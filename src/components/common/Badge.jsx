import React from 'react';

export const Badge = ({
  children,
  variant = 'primary', // 'primary' | 'accent' | 'success' | 'warning' | 'danger' | 'info' | 'neutral'
  className = '',
  icon: Icon,
  ...props
}) => {
  return (
    <span className={`badge badge-${variant} ${className}`} {...props}>
      {Icon && <Icon size={12} />}
      {children}
    </span>
  );
};

export default Badge;
