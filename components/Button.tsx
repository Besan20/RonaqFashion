import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'outline';
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  fullWidth = false, 
  className = '', 
  ...props 
}) => {
  const baseStyle = "px-6 py-2 rounded-full font-medium transition-all duration-300 transform active:scale-95 focus:outline-none shadow-sm";
  
  const variants = {
    primary: "bg-ronaq-gold text-white hover:bg-ronaq-goldHover hover:shadow-md",
    secondary: "bg-ronaq-pink text-ronaq-gold hover:bg-ronaq-pinkDark",
    danger: "bg-red-500 text-white hover:bg-red-600",
    outline: "border-2 border-ronaq-gold text-ronaq-gold hover:bg-ronaq-gold hover:text-white"
  };

  return (
    <button 
      className={`${baseStyle} ${variants[variant]} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};