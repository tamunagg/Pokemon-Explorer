import React from 'react';
import './Card.css';

function Card({
  children,
  variant = 'default',
  clickable = false,
  selected = false,
  backgroundColor,
  onClick,
  className = '',
}) {
  const cardClass = [
    'card',
    `card--${variant}`,
    clickable ? 'card--clickable' : '',
    selected ? 'card--selected' : '',
    className
  ].join(' ').trim();

  const handleKeyDown = (e) => {
    if (clickable && onClick && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      onClick();
    }
  };

  return (
    <div 
      className={cardClass}
      style={backgroundColor ? { backgroundColor } : {}}
      onClick={clickable ? onClick : undefined}
      onKeyDown={handleKeyDown}
      tabIndex={clickable ? 0 : -1}
      role={clickable ? 'button' : 'article'}
      aria-selected={selected}
    >
      {children}
    </div>
  );
}

export default Card;
