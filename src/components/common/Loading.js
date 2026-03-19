import React from 'react';
import './Loading.css';

function Loading({
  variant = 'spinner',
  size = 'medium',
  text = '',
  fullScreen = false,
  className = '',
}) {
  const containerClass = [
    'loading',
    fullScreen ? 'loading--fullscreen' : '',
    `loading--${size}`,
    className
  ].join(' ').trim();

  return (
    <div className={containerClass} role="status" aria-live="polite">
      {variant === 'spinner' && <div className="loading__spinner" />}
      {variant === 'pokeball' && <div className="loading__pokeball" />}
      {text && <p className="loading__text">{text}</p>}
      <span className="sr-only">Loading...</span>
    </div>
  );
}

export default Loading;
