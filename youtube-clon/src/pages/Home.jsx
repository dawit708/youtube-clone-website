
import React from 'react';
import VideoCard from '../components/VideoCard';

const Home = ({ videos }) => {
  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
      gap: '20px',
      padding: '24px'
    }}>
      {videos.map((vid) => (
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
  );
};

export default Home;