import React from 'react';

/**
 * HouslyLogo Component
 * Official branding for Hously Fintech Realty (https://hously.in/)
 * Provides full wordmark and compact icon formats.
 */
export const HouslyLogo = ({ collapsed = false, className = '', height = 36 }) => {
  if (collapsed) {
    return (
      <div 
        className={`hously-logo-compact ${className}`}
        style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
        title="Hously Fintech Realty"
      >
        <svg width={height} height={height} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Blue Modern Crest Base */}
          <rect width="40" height="40" rx="10" fill="#0F52BA" />
          {/* Architectural Skyline & House Lines */}
          <path d="M11 28V18L20 10L29 18V28H23V21H17V28H11Z" fill="#FFFFFF" fillOpacity="0.95" />
          {/* Fintech Gold Growth Accent */}
          <path d="M20 7L24 10.5L20 14L16 10.5L20 7Z" fill="#F59E0B" />
          <circle cx="20" cy="18" r="2.5" fill="#0F52BA" />
        </svg>
      </div>
    );
  }

  return (
    <div 
      className={`hously-logo-full ${className}`}
      style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', userSelect: 'none' }}
    >
      <svg width={height} height={height} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="40" height="40" rx="10" fill="#0F52BA" />
        <path d="M11 28V18L20 10L29 18V28H23V21H17V28H11Z" fill="#FFFFFF" fillOpacity="0.95" />
        <path d="M20 7L24 10.5L20 14L16 10.5L20 7Z" fill="#F59E0B" />
        <circle cx="20" cy="18" r="2.5" fill="#0F52BA" />
      </svg>
      
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
          <span style={{ 
            fontSize: '1.25rem', 
            fontWeight: '800', 
            letterSpacing: '0.04em', 
            color: '#0B192C',
            lineHeight: 1
          }}>
            HOUSLY
          </span>
          <span style={{
            fontSize: '9px',
            fontWeight: '800',
            backgroundColor: '#FEF3C7',
            color: '#B45309',
            padding: '2px 5px',
            borderRadius: '4px',
            letterSpacing: '0.05em'
          }}>
            CRM
          </span>
        </div>
        <span style={{ 
          fontSize: '0.625rem', 
          fontWeight: '700', 
          color: '#0F52BA', 
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
          marginTop: '2px'
        }}>
          Fintech Realty
        </span>
      </div>
    </div>
  );
};

export default HouslyLogo;
