const express = require('express');
const router = express.Router();
const { GoogleGenerativeAI } = require('@google/generative-ai');
const auth = require('../middleware/authMiddleware');
const User = require('../models/User');

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
// I have commented out the previous models as this one is working
const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

// @route   POST /api/ai/generate
// @desc    Generate content with AI chatbot
router.post('/generate', auth, async (req, res) => {
  const { prompt } = req.body;
  try {
    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ msg: 'User not found' });
    }
    
    // CORRECTED LINE: Use '|| {}' to prevent the crash if businessDetails is undefined.
    const { businessName, industry, targetAudience } = user.businessDetails || {};
    
    const context = `The user's business is: ${businessName || 'not specified'}. It's in the ${industry || 'not specified'} industry, targeting ${targetAudience || 'not specified'}.`;

    const fullPrompt = `You are a social media content creator. Based on the following business details: "${context}", and the user's request: "${prompt}", generate a compelling social media post. The tone should be human and engaging, not robotic. Provide text, and suggest an image or video idea.`;

    const result = await model.generateContent(fullPrompt);
    const response = await result.response;
    const text = response.text();

    res.json({ content: text });
  } catch (error) {
    console.error('AI content generation error:', error);
    res.status(500).json({ msg: 'Server error generating AI content.' });
  }
});

module.exports = router;