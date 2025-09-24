import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/layout/Header';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Register from './pages/Register';
import Chatbot from './components/Chatbot/Chatbot';
import PostCalendar from './components/Calendar/PostCalendar';
import PostEditor from './components/PostEditor/PostEditor';
import './App.css';

const App = () => {
  return (
    <Router>
      <div className="App">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/chatbot" element={<Chatbot />} />
            <Route path="/calendar" element={<PostCalendar />} />
            <Route path="/create-post" element={<PostEditor />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
};

export default App;