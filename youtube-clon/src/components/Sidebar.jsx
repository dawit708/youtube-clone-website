import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  Home, PlaySquare, Library, History, 
  Flame, Music2, Gamepad2, Trophy, Download, ChevronRight 
} from 'lucide-react';
import './Sidebar.css';

const Sidebar = ({ isOpen }) => {
  const location = useLocation();

  const mainItems = [
    { icon: <Home size={22} />, label: 'Home', path: '/' },
    { icon: <PlaySquare size={22} />, label: 'Short', path: '/short' },
    { icon: <Library size={22} />, label: 'Subscriptions', path: '/subscriptions' },
    { icon: <History size={22} />, label: 'You', path: '/you' },
  ];

  const secondaryGroups = [
    {
      title: 'Explore',
      items: [
        { icon: <Flame size={22} />, label: 'Trending', path: '/trending' },
        { icon: <Music2 size={22} />, label: 'Music', path: '/music' },
        { icon: <Gamepad2 size={22} />, label: 'Gaming', path: '/gaming' },
        { icon: <Trophy size={22} />, label: 'Sport', path: '/sport' },
        { icon: <Download size={22} />, label: 'Download', path: '/downloads' },
      ]
    }
  ];

  return (
    <aside className={`sidebar ${isOpen ? 'wide' : 'slim'}`}>
      <div className="sidebar-section">
        {mainItems.map((item, index) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={index}
              to={item.path}
              className={`sidebar-item ${isActive ? 'active' : ''}`}
            >
              <div className="icon-wrapper">{item.icon}</div>
              <span className="label">{item.label}</span>
            </Link>
          );
        })}
      </div>

      {isOpen && (
        <>
          <hr className="sidebar-divider" />
          {secondaryGroups.map((group, gIndex) => (
            <div key={gIndex} className="sidebar-section">
              <h3 className="section-title">
                {group.title} <ChevronRight size={14} />
              </h3>
              {group.items.map((item, iIndex) => {
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={iIndex}
                    to={item.path}
                    className={`sidebar-item ${isActive ? 'active' : ''}`}
                  >
                    <div className="icon-wrapper">{item.icon}</div>
                    <span className="label">{item.label}</span>
                  </Link>
                );
              })}
            </div>
          ))}
        </>
      )}
    </aside>
  );
};

export default Sidebar;