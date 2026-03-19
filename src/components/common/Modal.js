import React, { useEffect, useCallback } from 'react';
import './Modal.css';

function Modal({
  isOpen,
  onClose,
  children,
  showCloseButton = true,
  closeOnOverlayClick = true,
  onNavigate,
  hasPrevious = false,
  hasNext = false,
  className = '',
}) {
  const handleKeyDown = useCallback((event) => {
    if (event.key === 'Escape') {
      onClose();
    } else if (onNavigate) {
      if (event.key === 'ArrowLeft' && hasPrevious) onNavigate('prev');
      if (event.key === 'ArrowRight' && hasNext) onNavigate('next');
    }
  }, [onClose, onNavigate, hasPrevious, hasNext]);

  useEffect(() => {
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden'; 
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset'; 
    };
  }, [isOpen, handleKeyDown]);

  const handleOverlayClick = useCallback((event) => {
    if (closeOnOverlayClick && event.target === event.currentTarget) {
      onClose();
    }
  }, [closeOnOverlayClick, onClose]);

  if (!isOpen) return null;

  return (
    <div className="modal__overlay" onClick={handleOverlayClick}>
      {onNavigate && (
        <>
          <button 
            className="modal__nav modal__nav--prev" 
            onClick={() => onNavigate('prev')}
            disabled={!hasPrevious}
          >‹</button>
          <button 
            className="modal__nav modal__nav--next" 
            onClick={() => onNavigate('next')}
            disabled={!hasNext}
          >›</button>
        </>
      )}
      
      <div className={`modal ${className}`} role="dialog" aria-modal="true">
        {showCloseButton && (
          <button className="modal__close" onClick={onClose} aria-label="Close">✕</button>
        )}
        <div className="modal__content">{children}</div>
      </div>
    </div>
  );
}

export default Modal;
