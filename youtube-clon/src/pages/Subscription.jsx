
import React, { useState, useEffect } from 'react';
import VideoCard from '../components/VideoCard';

const API_KEY = "AIzaSyC8ETA5fgMWSi2RJJdrpEhYpOlLE7uaw1Q"; 
const SUBSCRIBED_CHANNELS = [
  'UCXuqSBlHAE6Xw-yeJA0Tunw', 
  'UC8butISFwT-Wl7EV0hUK0BQ', 
  'UC9CoOnJkIBMdeijd9qYTP_g', 
];

const Subscriptions = () => {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const fetchSubscriptionVideos = async () => {
    setLoading(true);
    try {
      const promises = SUBSCRIBED_CHANNELS.map(channelId =>
        fetch(
          `https://www.googleapis.com/youtube/v3/search?part=snippet&channelId=${channelId}&maxResults=10&order=date&type=video&key=${API_KEY}`
        ).then(res => res.json())
      );

      const results = await Promise.all(promises);
      let allVideos = [];
      results.forEach(data => {
        if (data.items) {
          const formatted = data.items.map(item => ({
            id: item.id.videoId,
            thumbnail: item.snippet.thumbnails.high.url,
            title: item.snippet.title,
            channel: item.snippet.channelTitle,
            views: "Check on YouTube",
            time: new Date(item.snippet.publishedAt).toLocaleDateString()
          }));
          allVideos = [...allVideos, ...formatted];
        } else if (data.error) {
          console.error("YouTube API Error:", data.error.message);
        }
      });
      allVideos.sort((a, b) => new Date(b.time) - new Date(a.time));
      setVideos(allVideos);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSubscriptionVideos();
  }, []);

  if (loading) return <div style={{ color: 'white', padding: '20px' }}>Loading your subscriptions...</div>;
  if (error) return <div style={{ color: 'white', padding: '20px' }}>Error: {error}</div>;

  return (
    <div style={{ padding: '24px' }}>
      <h2 style={{ color: 'white', marginBottom: '20px' }}>Subscriptions</h2>
      {videos.length === 0 ? (
        <p style={{ color: '#aaa' }}>
          You haven't subscribed to any channels yet. Videos from channels you subscribe to will appear here.
        </p>
      ) : (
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
      )}
    </div>
  );
};

export default Subscriptions;