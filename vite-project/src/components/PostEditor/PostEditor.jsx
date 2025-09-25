import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom'; // <--- ADD THIS IMPORT

const PostEditor = () => {
    // 1. Initialize useNavigate hook
    const navigate = useNavigate();
    
    const [postData, setPostData] = useState({
        content: '',
        scheduledAt: '',
        platforms: [],
        image: '',
    });

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        if (type === 'checkbox') {
            setPostData((prev) => ({
                ...prev,
                platforms: checked
                    ? [...prev.platforms, value]
                    : prev.platforms.filter((platform) => platform !== value),
            }));
        } else {
            setPostData((prev) => ({
                ...prev,
                [name]: value,
            }));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        // Check if Instagram is selected
        const isInstagramSelected = postData.platforms.includes('instagram');

        try {
            const token = localStorage.getItem('token');
            const apiUrl = import.meta.env.VITE_REACT_APP_API_URL || 'http://localhost:5000';

            // 1. Save the post to your database (for scheduling/history)
            await axios.post(`${apiUrl}/api/posts`, postData, {
                headers: { 'x-auth-token': token },
            });
            alert('Post scheduled successfully!');

            // 2. Publish to Instagram immediately if selected
            if (isInstagramSelected) {
                const publishRes = await axios.post(`${apiUrl}/api/social/instagram/publish`, {
                    content: postData.content,
                    image: postData.image,
                }, {
                    headers: { 'x-auth-token': token },
                });
                alert(`Instagram Publish Success! Post ID: ${publishRes.data.postId}`);
            }
            
            // 3. Clear form and redirect to dashboard
            setPostData({ content: '', scheduledAt: '', platforms: [], image: '' });
            navigate('/dashboard'); // <--- REDIRECT AFTER SUCCESS

        } catch (err) {
            console.error("Publish Error:", err.response ? err.response.data : err.message);
            
            let errorMessage = 'Failed to process post.';
            if (err.response && err.response.data && err.response.data.message) {
                errorMessage += ` Server error: ${err.response.data.message}`;
            } else if (isInstagramSelected) {
                // Specific message if Instagram publish fails (e.g., token expired)
                errorMessage = "Failed to publish to Instagram. Please reconnect your Instagram account.";
            }

            alert(errorMessage);
        }
    };

    return (
        <div className="container mx-auto my-8 p-8 bg-white rounded-lg shadow-lg max-w-xl">
            <h2 className="text-2xl font-bold mb-6 text-gray-800 text-center">Create New Post</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                    <label htmlFor="content" className="block text-gray-700 font-semibold mb-2">Post Content</label>
                    <textarea
                        id="content"
                        name="content"
                        value={postData.content}
                        onChange={handleChange}
                        placeholder="Write your post content..."
                        required
                        rows="5"
                        className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>
                <div>
                    <label htmlFor="scheduledAt" className="block text-gray-700 font-semibold mb-2">Schedule Time</label>
                    <input
                        id="scheduledAt"
                        type="datetime-local"
                        name="scheduledAt"
                        value={postData.scheduledAt}
                        onChange={handleChange}
                        required
                        className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>
                <div>
                    <span className="block text-gray-700 font-semibold mb-2">Platforms</span>
                    <div className="flex items-center space-x-4">
                        <label className="flex items-center">
                            <input type="checkbox" name="platforms" value="twitter" onChange={handleChange} className="mr-2 text-blue-500 focus:ring-blue-500" />
                            Twitter
                        </label>
                        <label className="flex items-center">
                            <input type="checkbox" name="platforms" value="linkedin" onChange={handleChange} className="mr-2 text-blue-500 focus:ring-blue-500" />
                            LinkedIn
                        </label>
                        <label className="flex items-center">
                            <input type="checkbox" name="platforms" value="instagram" onChange={handleChange} className="mr-2 text-blue-500 focus:ring-blue-500" />
                            Instagram
                        </label>
                    </div>
                </div>
                <div>
                    <label htmlFor="image" className="block text-gray-700 font-semibold mb-2">Image URL (Optional)</label>
                    <input
                        id="image"
                        type="text"
                        name="image"
                        value={postData.image}
                        onChange={handleChange}
                        placeholder="e.g., https://example.com/image.jpg"
                        className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>
                <button
                    type="submit"
                    className="w-full bg-blue-600 text-white font-semibold py-3 rounded-lg hover:bg-blue-700 transition duration-300"
                >
                    Schedule Post
                </button>
            </form>
        </div>
    );
};

export default PostEditor;