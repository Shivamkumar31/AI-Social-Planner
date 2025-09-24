const express = require('express');
const router = express.Router();
const axios = require('axios');
const auth = require('../middleware/authMiddleware'); // Your existing auth middleware
const User = require('../models/User'); // Your existing User model
const { URLSearchParams } = require('url');

// --- Instagram OAuth 2.0 Routes ---

// @route   GET /api/social/instagram/auth
// @desc    Initiate Instagram OAuth flow
router.get('/instagram/auth', (req, res) => {
    const params = new URLSearchParams({
        client_id: process.env.INSTAGRAM_CLIENT_ID,
        redirect_uri: process.env.INSTAGRAM_REDIRECT_URI,
        scope: 'user_profile,instagram_content_publish,pages_show_list,pages_read_engagement',
        response_type: 'code'
    });
    res.redirect(`https://api.instagram.com/oauth/authorize?${params.toString()}`);
});

// @route   GET /api/social/instagram/callback
// @desc    Instagram OAuth callback to get a long-lived access token
router.get('/instagram/callback', auth, async (req, res) => {
    const { code } = req.query;

    if (!code) {
        return res.redirect('http://localhost:5173/dashboard?status=error');
    }

    try {
        const tokenResponse = await axios.post(
            'https://api.instagram.com/oauth/access_token',
            new URLSearchParams({
                client_id: process.env.INSTAGRAM_CLIENT_ID,
                client_secret: process.env.INSTAGRAM_CLIENT_SECRET,
                grant_type: 'authorization_code',
                redirect_uri: process.env.INSTAGRAM_REDIRECT_URI,
                code
            }).toString(),
            { headers: { 'Content-Type': 'application/x-www-form-urlencoded' } }
        );

        const shortLivedToken = tokenResponse.data.access_token;
        const userId = tokenResponse.data.user_id;

        const longLivedTokenResponse = await axios.get(
            'https://graph.instagram.com/access_token',
            {
                params: {
                    grant_type: 'ig_exchange_token',
                    client_secret: process.env.INSTAGRAM_CLIENT_SECRET,
                    access_token: shortLivedToken
                }
            }
        );

        const longLivedToken = longLivedTokenResponse.data.access_token;

        const user = await User.findById(req.user.id);
        if (user) {
            user.socialAccounts.instagram = { accessToken: longLivedToken, userId: userId };
            await user.save();
        }

        res.redirect('http://localhost:5173/dashboard?status=success');
    } catch (err) {
        console.error('Instagram OAuth Error:', err.response ? err.response.data : err.message);
        res.redirect('http://localhost:5173/dashboard?status=error');
    }
});

// --- Instagram Publish Route ---

// @route   POST /api/social/instagram/publish
// @desc    Publish a post to Instagram
router.post('/instagram/publish', auth, async (req, res) => {
    const { content, image } = req.body; // text + optional image

    try {
        const user = await User.findById(req.user.id);
        if (!user || !user.socialAccounts.instagram) {
            return res.status(400).json({ message: 'Instagram not connected' });
        }

        const { accessToken, userId } = user.socialAccounts.instagram;

        // Step 1: Create a media object container
        const mediaResponse = await axios.post(
            `https://graph.facebook.com/v17.0/${userId}/media`,
            null,
            {
                params: {
                    caption: content,
                    image_url: image || undefined,
                    access_token: accessToken
                }
            }
        );

        const creationId = mediaResponse.data.id;

        // Step 2: Publish the media
        const publishResponse = await axios.post(
            `https://graph.facebook.com/v17.0/${userId}/media_publish`,
            null,
            {
                params: {
                    creation_id: creationId,
                    access_token: accessToken
                }
            }
        );

        res.json({ message: 'Post published successfully', postId: publishResponse.data.id });

    } catch (err) {
        console.error('Instagram Publish Error:', err.response ? err.response.data : err.message);
        res.status(500).json({ message: 'Failed to publish post' });
    }
});

module.exports = router;
