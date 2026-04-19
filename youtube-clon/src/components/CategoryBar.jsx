// CategoryBar.jsx
import React from 'react';
import './CategoryBar.css';

const categories = ["All", "Satyhervy", "Music", "Ethiopian Music", "Live", "Gaming", "Mixes", "Recent", "Watched", "New to you"];

const CategoryBar = () => {
  return (
    <div className="category-bar">
      {categories.map((item, index) => (
        <button key={index} className={`category-pill ${index === 0 ? 'active' : ''}`}>
          {item}
        </button>
      ))}
    </div>
  );
};

export default CategoryBar;