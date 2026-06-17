import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'danger' | 'warning';
}

export const Button: React.FC<ButtonProps> = ({ children, variant = 'primary', ...props }) => {
  const getColor = () => {
    if (variant === 'danger') return '#dc3545';
    if (variant === 'warning') return '#ffc107';
    return '#007bff';
  };

  return (
    <button
      style={{
        padding: '8px 16px',
        borderRadius: '4px',
        border: 'none',
        color: variant === 'warning' ? '#000' : '#fff',
        backgroundColor: getColor(),
        cursor: 'pointer',
        fontWeight: 'bold'
      }}
      {...props}
    >
      {children}
    </button>
  );
};