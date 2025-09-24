// client/src/pages/Dashboard.jsx
import React from "react";
import axios from "axios";

const Dashboard = () => {
  const handleLinkInstagram = () => {
    window.location.href = `http://localhost:5000/api/social/instagram/auth`;
  };

  return (
    <div className="container mx-auto my-8 p-8 bg-white rounded-lg shadow-lg">
      <h2 className="text-3xl font-bold mb-4 text-gray-800">Dashboard 🚀</h2>
      <p className="text-gray-600 mb-6">
        Welcome back! Use the navigation bar to manage your social media content.
      </p>

      {/* Cards Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-gray-100 p-6 rounded-lg shadow-inner">
          <h3 className="text-xl font-semibold mb-2 text-gray-800">Chatbot</h3>
          <p className="text-gray-600">Generate creative post ideas with AI.</p>
        </div>

        <div className="bg-gray-100 p-6 rounded-lg shadow-inner">
          <h3 className="text-xl font-semibold mb-2 text-gray-800">Calendar</h3>
          <p className="text-gray-600">View and manage all your scheduled posts.</p>
        </div>

        <div className="bg-gray-100 p-6 rounded-lg shadow-inner">
          <h3 className="text-xl font-semibold mb-2 text-gray-800">Create Post</h3>
          <p className="text-gray-600">Schedule a new post for your platforms.</p>
        </div>
      </div>

      {/* Connect Social Accounts Section */}
      <div className="mt-8">
        <h3 className="text-xl font-semibold mb-4 text-gray-800">
          Connect Social Accounts
        </h3>
        <button
          onClick={handleLinkInstagram}
          className="bg-purple-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-purple-700 transition duration-300"
        >
          Connect Instagram
        </button>
      </div>
    </div>
  );
};

export default Dashboard;

