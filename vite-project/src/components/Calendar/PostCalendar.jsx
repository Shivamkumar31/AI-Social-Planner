import React, { useEffect, useState } from 'react';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';
import axios from 'axios';

const PostCalendar = () => {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const token = localStorage.getItem('token');

       const apiUrl = import.meta.env.VITE_REACT_APP_API_URL || 'http://localhost:5000';

        const res = await axios.get(`${apiUrl}/api/posts`, {
          headers: { 'x-auth-token': token },
        });
        const formattedEvents = res.data.map(post => ({
          title: post.content.substring(0, 50) + '...',
          date: post.scheduledAt,
          id: post._id,
          // Optional: Color code based on platform
          backgroundColor: post.platforms.includes('twitter') ? '#1DA1F2' :
                           post.platforms.includes('linkedin') ? '#0A66C2' : '#E1306C',
        }));
        setEvents(formattedEvents);
      } catch (error) {
        console.error('Failed to fetch posts:', error);
      }
    };
    fetchPosts();
  }, []);

  return (
    <div className="container mx-auto my-8 p-4 bg-white rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">Scheduled Posts Calendar</h2>
      <FullCalendar
        plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
        initialView="dayGridMonth"
        headerToolbar={{
          left: 'prev,next today',
          center: 'title',
          right: 'dayGridMonth,timeGridWeek,timeGridDay'
        }}
        events={events}
        height="auto"
      />
    </div>
  );
};

export default PostCalendar;