import React from 'react';
import { getTypeColor } from '../../utils/normalizers';
import './TypeBadge.css';

function TypeBadge({ type, size = 'medium', className = '' }) {
  const color = getTypeColor(type) || '#777'; // Fallback color
  
  return (
    <span 
      className={`type-badge type-badge--${size} ${className}`}
      style={{ 
        borderColor: color,
        color: color,
        boxShadow: `inset 0 0 5px ${color}33, 0 0 10px ${color}44`
      }}
    >
      {type}
    </span>
  );
}

export default TypeBadge;
