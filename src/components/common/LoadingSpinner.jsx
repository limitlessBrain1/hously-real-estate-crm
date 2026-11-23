import React from 'react';

export const LoadingSpinner = ({ size = 32, text = 'Loading...' }) => {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '40px 20px',
      gap: '12px',
      color: 'var(--text-muted)'
    }}>
      <div 
        className="spinner" 
        style={{ width: size, height: size }} 
      />
      {text && <span style={{ fontSize: 'var(--font-size-sm)' }}>{text}</span>}
    </div>
  );
};

export default LoadingSpinner;
