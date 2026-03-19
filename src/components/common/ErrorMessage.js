import React from 'react';
import Button from './Button';
import './ErrorMessage.css';

function ErrorMessage({
  title = 'Something went wrong',
  message = 'An unexpected error occurred.',
  onRetry,
  showIcon = true,
  variant = 'default',
  className = '',
}) {
  return (
    <div className={`error-message error-message--${variant} ${className}`} role="alert">
      {showIcon && <div className="error-message__icon">⚠️</div>}
      <div className="error-message__content">
        <h3 className="error-message__title">{title}</h3>
        <p className="error-message__text">{message}</p>
        {onRetry && (
          <Button variant="danger" size="small" onClick={onRetry} className="error-message__retry">
            Try Again
          </Button>
        )}
      </div>
    </div>
  );
}

export default ErrorMessage;