import React from 'react';
import { cn } from '../utils/cn';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', isLoading, children, ...props }, ref) => {
    const variants = {
      primary: 'gold-button',
      secondary: 'bg-primary-charcoal hover:bg-white/10 text-white border border-white/10',
      outline: 'bg-transparent border border-primary-gold/50 text-primary-gold hover:bg-primary-gold/10',
      ghost: 'bg-transparent hover:bg-white/5 text-gray-300 hover:text-white',
    };

    const sizes = {
      sm: 'px-3 py-1.5 text-sm',
      md: 'px-5 py-2.5 text-base',
      lg: 'px-8 py-3.5 text-lg font-semibold',
    };

    return (
      <button
        ref={ref}
        className={cn(
          'relative inline-flex items-center justify-center rounded-xl font-medium transition-all duration-300 ease-out focus:outline-none focus:ring-2 focus:ring-primary-purple/50 disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden',
          variants[variant],
          sizes[size],
          className
        )}
        disabled={isLoading || props.disabled}
        {...props}
      >
        {isLoading && (
          <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-current" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
        )}
        <span className="relative z-10 flex items-center gap-2">{children}</span>
        
        {/* Subtle glow effect on hover for primary */}
        {variant === 'primary' && (
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-primary-indigo to-primary-purple opacity-0 hover:opacity-100 transition-opacity duration-300 blur-md"></div>
        )}
      </button>
    );
  }
);
Button.displayName = 'Button';
