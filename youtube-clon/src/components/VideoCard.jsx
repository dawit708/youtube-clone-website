import React, { useState } from 'react';

const VideoCard = ({ id, title, channel, views, time, thumbnail }) => {
  const [playing, setPlaying] = useState(false);

  const handlePlay = () => {
    setPlaying(true);
  };

  return (
    <div className="video-card" style={{ width: '100%', marginBottom: '20px' }}>
      <div
        style={{
          position: 'relative',
          paddingTop: '56.25%',
          borderRadius: '12px',
          overflow: 'hidden',
          backgroundColor: '#272727',
          cursor: 'pointer',
        }}
        onClick={!playing ? handlePlay : undefined}
      >
        {!playing ? (
          <>
            <img
              src={thumbnail}
              alt={title}
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                objectFit: 'cover',
              }}
            />
            <div
              style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                width: '60px',
                height: '60px',
                backgroundColor: 'rgba(0,0,0,0.7)',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontSize: '30px',
              }}
            >
              ▶
            </div>
          </>
        ) : (
          <iframe
            src={`https://www.youtube.com/embed/${id}?autoplay=1`}
            title={title}
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
            }}
          />
        )}
      </div>

      <div style={{ marginTop: '10px' }}>
        <h3
          style={{
            fontSize: '16px',
            margin: '8px 0',
            color: '#fff',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
            lineHeight: '1.4',
          }}
        >
          {title}
        </h3>
        <p style={{ color: '#aaa', fontSize: '14px', margin: '2px 0' }}>
          {channel}
        </p>
        <p style={{ color: '#aaa', fontSize: '12px' }}>
          {views} • {time}
        </p>
      </div>
    </div>
  );
};

export default VideoCard;