import React from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <header className="bg-gray-800 text-white p-4 shadow-lg">
      <div className="container mx-auto flex justify-between items-center">
        <h1 className="text-2xl font-bold">AI Social Planner ✨</h1>
        <nav className="space-x-4">
          <Link to="/" className="hover:text-gray-300 transition duration-300">Dashboard</Link>
          <Link to="/chatbot" className="hover:text-gray-300 transition duration-300">Chatbot</Link>
          <Link to="/calendar" className="hover:text-gray-300 transition duration-300">Calendar</Link>
          <Link to="/create-post" className="hover:text-gray-300 transition duration-300">Create Post</Link>
          <Link to="/login" className="hover:text-gray-300 transition duration-300">Login</Link>
          <Link to="/register" className="hover:text-gray-300 transition duration-300">Register</Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;