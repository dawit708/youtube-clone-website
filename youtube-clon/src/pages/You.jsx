// src/pages/You.jsx
import React from 'react';
import { User, Settings, ChevronRight } from 'lucide-react'; // optional icons
import VideoCard from '../components/VideoCard';

// Placeholder data for the user's uploaded videos (replace with real data later)
const userVideos = [
  {
    id: 'video1',
    thumbnail: 'https://via.placeholder.com/300x169?text=My+Video+1',
    title: 'My First Video',
    channel: 'Dawit Tsigie',
    views: '1.2K views',
    time: '2 days ago'
  },
  {
    id: 'video2',
    thumbnail: 'https://via.placeholder.com/300x169?text=My+Video+2',
    title: 'Ethiopian Music Reaction',
    channel: 'Dawit Tsigie',
    views: '5.4K views',
    time: '1 week ago'
  },
  {
    id: 'video3',
    thumbnail: 'https://via.placeholder.com/300x169?text=My+Video+3',
    title: 'Vlog: Addis Ababa',
    channel: 'Dawit Tsigie',
    views: '3K views',
    time: '3 weeks ago'
  },
  // Add more as needed
];

const You = () => {
  // In a real app, you'd fetch the user's data from an API or auth context
  const user = {
    name: 'Dawit Tsigie',
    handle: '@DawitTsigie',
    avatar: 'https://via.placeholder.com/80', // placeholder avatar
    subscribers: '1.2K subscribers',
    channelId: 'UCxxxxxxxxxxxxxxxx' // hypothetical channel ID
  };

  const handleViewChannel = () => {
    // In a real app, navigate to the user's channel page
    alert('Navigating to your channel (simulated)');
    // window.location.href = `/channel/${user.channelId}`;
  };

  const handleSwitchAccount = () => {
    alert('Switch account feature - would open account switcher');
  };

  return (
    <div style={{ padding: '24px', color: 'white' }}>
      {/* Profile Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '24px', marginBottom: '32px' }}>
        <img
          src={user.avatar}
          alt={user.name}
          style={{
            width: '80px',
            height: '80px',
            borderRadius: '50%',
            objectFit: 'cover',
            backgroundColor: '#333'
          }}
        />
        <div>
          <h1 style={{ fontSize: '28px', margin: '0 0 4px 0' }}>{user.name}</h1>
          <p style={{ color: '#aaa', margin: '0 0 8px 0' }}>
            {user.handle} • {user.subscribers}
          </p>
          <div style={{ display: 'flex', gap: '12px' }}>
            <button
              onClick={handleViewChannel}
              style={{
                backgroundColor: '#3ea6ff',
                color: '#0f0f0f',
                border: 'none',
                padding: '8px 16px',
                borderRadius: '20px',
                fontWeight: 'bold',
                cursor: 'pointer'
              }}
            >
              View channel
            </button>
            <button
              onClick={handleSwitchAccount}
              style={{
                backgroundColor: 'transparent',
                color: 'white',
                border: '1px solid #555',
                padding: '8px 16px',
                borderRadius: '20px',
                cursor: 'pointer'
              }}
            >
              Switch account
            </button>
          </div>
        </div>
      </div>

      {/* Section: Your videos */}
      <div style={{ marginTop: '32px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <h2 style={{ fontSize: '20px', margin: 0 }}>Your videos</h2>
          <button style={{ background: 'none', border: 'none', color: '#3ea6ff', cursor: 'pointer' }}>
            Manage videos <ChevronRight size={16} style={{ verticalAlign: 'middle' }} />
          </button>
        </div>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
          gap: '20px'
        }}>
          {userVideos.map(vid => (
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

      {/* You can add more sections: Playlists, Liked videos, History, etc. */}
      <div style={{ marginTop: '40px' }}>
        <h2 style={{ fontSize: '20px', marginBottom: '16px' }}>Playlists</h2>
        <p style={{ color: '#aaa' }}>No playlists yet. Create one to organize your videos.</p>
      </div>
    </div>
  );
};

export default You;