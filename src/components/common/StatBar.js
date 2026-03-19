import React from 'react';
import './StatBar.css';

function StatBar({ label, value = 0, maxValue = 255, color }) {
  const numericValue = Number(value);
  const percentage = Math.min((numericValue / maxValue) * 100, 100);
  
  return (
    <div className="stat-bar">
      <div className="stat-bar__header">
        <span className="stat-bar__label">{label.replace('-', ' ')}</span>
        <span className="stat-bar__value">{numericValue}</span>
      </div>
      <div className="stat-bar__track">
        <div 
          className="stat-bar__fill" 
          style={{ 
            width: `${percentage}%`,
            // Background color is now dynamically applied based on stat type
            backgroundColor: color,
            backgroundImage: 'none',
            boxShadow: `0 0 10px ${color}44` // Subtle glow in matching color
          }} 
        />
      </div>
    </div>
  );
}

export default StatBar;
