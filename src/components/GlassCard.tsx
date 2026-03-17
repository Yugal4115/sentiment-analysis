import React from 'react';
import { cn } from '../utils/cn';

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'light' | 'dark';
  glow?: boolean;
}

export const GlassCard: React.FC<GlassCardProps> = ({ 
  className, 
  variant = 'light', 
  glow = false,
  children, 
  ...props 
}) => {
  return (
    <div
      className={cn(
        'glass-card relative overflow-hidden transition-all duration-500',
        glow && 'hover:shadow-[0_0_30px_rgba(250,204,21,0.3)]',
        className
      )}
      {...props}
    >
      {/* Content */}
      <div className="relative z-10 p-6 md:p-8">
        {children}
      </div>
    </div>
  );
};
