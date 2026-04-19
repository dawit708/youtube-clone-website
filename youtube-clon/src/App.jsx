import React, { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import CategoryBar from './components/CategoryBar';
import VideoCard from './components/VideoCard';
import Home from './pages/Home'
import Music from './pages/Music'
import Short from './pages/Short'
import Sport from './pages/Sport'
import Gaming from './pages/Gaming'
import Trading from './pages/Trending'
import Subscription from './pages/Subscription'
import You from './pages/You'
// import Download from './pages/Downloads'

export default function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [videos, setVideos] = useState([]);
  
  const API_KEY ="AIzaSyC8ETA5fgMWSi2RJJdrpEhYpOlLE7uaw1Q"; 

  const fetchVideos = async (query = "Ethiopian Music") => {
    try {
      const response = await fetch(
        `https://www.googleapis.com/youtube/v3/search?part=snippet&maxResults=50&q=${query}&type=video&key=${API_KEY}`
      );
      const data = await response.json();
      
      console.log("API Response:", data); 

      if (data.items) {
        const formattedVideos = data.items.map(item => ({
          id: item.id.videoId,
          thumbnail: item.snippet.thumbnails.high.url,
          title: item.snippet.title,
          channel: item.snippet.channelTitle,
          views: "Check on YouTube", 
          time: new Date(item.snippet.publishedAt).toLocaleDateString()
        }));
        setVideos(formattedVideos);
      } else if (data.error) {
        console.error("YouTube API Error:", data.error.message);
      }
    } catch (error) {
      console.error("Error fetching YouTube data:", error);
    }
  };

  useEffect(() => {
    fetchVideos(); 
  }, []);

  return (
    <div style={{ backgroundColor: '#0f0f0f', minHeight: '100vh', color: 'white' }}>
      <Navbar onSearch={fetchVideos} toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} />
      
      <div style={{ display: 'flex' }}>
        <Sidebar isOpen={isSidebarOpen} />
        
        <main style={{ flex: 1, overflowX: 'hidden' }}>
          <CategoryBar />
          <Routes>
             <Route path="/" element={<Home videos={videos} />} />
               <Route path="/music" element={<Music />} />
                  <Route path="/short" element={<Short/>} />
                  <Route path="/sport" element={<Sport/>} />
                  <Route path="/gaming" element={<Gaming/>} />
                    <Route path="/tranding" element={<Trading/>} />
                    <Route path="/subscription" element={<Subscription/>} />
                     <Route path="/you" element={<You/>} />
                    {/* <Route path="/Downloads" element={<Downloads/>} /> */}
          </Routes>
          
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
        </main>
      </div>
    </div>
  );
}