import React from 'react';
import { ArrowRight } from 'lucide-react';

interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'outline';
  className?: string;
  fullWidth?: boolean;
}

const WHATSAPP_LINK = "https://wa.me/message/6DBQJ5GH657BD1";

const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  className = '', 
  fullWidth = false 
}) => {
  const baseStyles = "inline-flex items-center justify-center font-semibold transition-all duration-300 rounded-lg px-6 py-3 gap-2 group";
  
  const variants = {
    primary: "bg-brand-orange hover:bg-brand-orangeHover text-white shadow-lg shadow-brand-orange/20",
    outline: "border border-white/20 hover:border-brand-orange hover:text-brand-orange bg-transparent text-white"
  };

  return (
    <a 
      href={WHATSAPP_LINK}
      target="_blank"
      rel="noopener noreferrer"
      className={`${baseStyles} ${variants[variant]} ${fullWidth ? 'w-full' : ''} ${className}`}
    >
      {children}
      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
    </a>
  );
};

export default Button;