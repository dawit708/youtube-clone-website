// src/pages/Gaming.jsx
import React, { useState, useEffect } from 'react';
import VideoCard from '../components/VideoCard';

const API_KEY = "AIzaSyC8ETA5fgMWSi2RJJdrpEhYpOlLE7uaw1Q"; // Move to .env later

const Gaming = () => {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchGamingVideos = async () => {
    setLoading(true);
    try {
      // Use a query that targets gaming content (gameplay, highlights, walkthroughs, etc.)
      const response = await fetch(
        `https://www.googleapis.com/youtube/v3/search?part=snippet&maxResults=50&q=gaming highlights&type=video&key=${API_KEY}`
      );
      const data = await response.json();

      if (data.items) {
        const formatted = data.items.map(item => ({
          id: item.id.videoId,
          thumbnail: item.snippet.thumbnails.high.url,
          title: item.snippet.title,
          channel: item.snippet.channelTitle,
          views: "Check on YouTube",
          time: new Date(item.snippet.publishedAt).toLocaleDateString()
        }));
        setVideos(formatted);
      } else if (data.error) {
        setError(data.error.message);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGamingVideos();
  }, []);

  if (loading) return <div style={{ color: 'white', padding: '20px' }}>Loading gaming videos...</div>;
  if (error) return <div style={{ color: 'white', padding: '20px' }}>Error: {error}</div>;

  return (
    <div style={{ padding: '24px' }}>
      <h2 style={{ color: 'white', marginBottom: '20px' }}>Gaming</h2>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
        gap: '20px'
      }}>
        {videos.map(vid => (
          <VideoCard
            key={vid.id}
            id={vid.id}
            thumbnail={vid.thumbnail}
            title={vid.title}
            channel={vid.channel}
            views={vid.views}
            time={vid.time}
          />
        ))}
      </div>
    </div>
  );
};

export default Gaming;