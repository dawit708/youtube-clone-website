// src/pages/Shorts.jsx
import React, { useState, useEffect, useRef } from 'react';
import { useInView } from 'react-intersection-observer';

const API_KEY = "AIzaSyC8ETA5fgMWSi2RJJdrpEhYpOlLE7uaw1Q"; // Move to .env

// Helper component for a single short video
const ShortVideo = ({ video, isPlaying, onPlay }) => {
  const { ref, inView } = useInView({
    threshold: 0.8, // video is considered visible when 80% in view
  });

  const iframeRef = useRef(null);

  useEffect(() => {
    if (!iframeRef.current) return;

    // When visibility changes, send play/pause commands to the iframe
    if (inView) {
      // Post message to YouTube iframe to play video
      iframeRef.current.contentWindow.postMessage(
        '{"event":"command","func":"playVideo","args":""}',
        '*'
      );
      onPlay(video.id); // optional: track which video is playing
    } else {
      iframeRef.current.contentWindow.postMessage(
        '{"event":"command","func":"pauseVideo","args":""}',
        '*'
      );
    }
  }, [inView, video.id, onPlay]);

  return (
    <div
      ref={ref}
      style={{
        height: '100vh',
        width: '100%',
        maxWidth: '400px', // typical shorts width
        margin: '0 auto',
        position: 'relative',
        scrollSnapAlign: 'start',
        backgroundColor: '#000',
      }}
    >
      <iframe
        ref={iframeRef}
        src={`https://www.youtube.com/embed/${video.id}?enablejsapi=1&autoplay=0&controls=1&modestbranding=1&rel=0`}
        title={video.title}
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        style={{
          width: '100%',
          height: '100%',
          pointerEvents: inView ? 'auto' : 'none', // prevent interaction when not visible
        }}
      />
      <div style={{
        position: 'absolute',
        bottom: '20px',
        left: '10px',
        color: 'white',
        textShadow: '1px 1px 2px black',
      }}>
        <h3>{video.title}</h3>
        <p>{video.channel}</p>
      </div>
    </div>
  );
};

const Shorts = () => {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentPlayingId, setCurrentPlayingId] = useState(null);

  const fetchShorts = async () => {
    setLoading(true);
    try {
      // Search for YouTube Shorts – you can refine the query
      const response = await fetch(
        `https://www.googleapis.com/youtube/v3/search?part=snippet&maxResults=20&q=shorts&type=video&videoDuration=short&key=${API_KEY}`
      );
      const data = await response.json();

      if (data.items) {
        const formatted = data.items.map(item => ({
          id: item.id.videoId,
          thumbnail: item.snippet.thumbnails.high.url,
          title: item.snippet.title,
          channel: item.snippet.channelTitle,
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
    fetchShorts();
  }, []);

  if (loading) return <div style={{ color: 'white', padding: '20px' }}>Loading shorts...</div>;
  if (error) return <div style={{ color: 'white', padding: '20px' }}>Error: {error}</div>;

  return (
    <div
      style={{
        height: '100vh',
        overflowY: 'scroll',
        scrollSnapType: 'y mandatory',
        backgroundColor: '#0f0f0f',
      }}
    >
      {videos.map((video) => (
        <ShortVideo
          key={video.id}
          video={video}
          isPlaying={currentPlayingId === video.id}
          onPlay={setCurrentPlayingId}
        />
      ))}
    </div>
  );
};

export default Shorts;