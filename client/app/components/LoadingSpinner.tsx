"use client";

import { useThemeClasses } from "../hooks/useThemeClasses";

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  color?: string;
  className?: string;
}

export default function LoadingSpinner({ 
  size = 'md', 
  color,
  className = '' 
}: LoadingSpinnerProps) {
  const { text } = useThemeClasses();
  const spinnerColor = color || 'currentColor';
  
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-8 h-8',
    lg: 'w-12 h-12',
  };

  return (
    <div className={`${sizeClasses[size]} ${className} ${text}`}>
      <div 
        className={`w-full h-full border-2 border-t-transparent rounded-full animate-spin`}
        style={{ borderColor: spinnerColor, borderTopColor: 'transparent' }}
      />
    </div>
  );
}
