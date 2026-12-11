import React from 'react';
import { motion } from 'framer-motion';

const Button = ({
  children,
  variant = 'primary', // 'primary' (Yellow) | 'secondary' (Green) | 'navy' | 'outline'
  size = 'md', // 'sm' | 'md' | 'lg'
  onClick,
  type = 'button',
  icon: Icon,
  className = '',
  disabled = false,
  ...props
}) => {
  const baseStyles = "inline-flex items-center justify-center font-semibold rounded-xl transition-all duration-300 transform focus:outline-none focus:ring-2 focus:ring-offset-2 whitespace-nowrap";
  
  const variants = {
    primary: "bg-bsa-accent hover:bg-bsa-accent/90 text-bsa-primary shadow-md hover:shadow-lg focus:ring-bsa-accent border-2 border-bsa-accent font-bold",
    secondary: "bg-bsa-green hover:bg-bsa-green/90 text-white shadow-md hover:shadow-lg focus:ring-bsa-green border-2 border-bsa-green font-bold",
    navy: "bg-bsa-primary hover:bg-bsa-primary/90 text-white shadow-bsa-card hover:shadow-lg focus:ring-bsa-primary border-2 border-bsa-primary font-bold",
    outline: "bg-transparent border-2 border-bsa-primary text-bsa-primary hover:bg-bsa-primary hover:text-white focus:ring-bsa-primary font-bold",
    outlineYellow: "bg-transparent border-2 border-bsa-accent text-bsa-primary hover:bg-bsa-accent hover:text-bsa-primary focus:ring-bsa-accent font-bold",
  };

  const sizes = {
    sm: "px-4 py-2 text-sm gap-2",
    md: "px-5 py-2.5 sm:px-6 sm:py-3 text-base gap-2.5",
    lg: "px-5 py-3 sm:px-6 sm:py-3.5 text-base sm:text-lg gap-2.5 sm:gap-3",
  };

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.97 }}
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${className}`}
      {...props}
    >
      <span>{children}</span>
      {Icon && <Icon className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1 shrink-0" />}
    </motion.button>
  );
};

export default Button;
