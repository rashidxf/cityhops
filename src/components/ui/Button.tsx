'use client';

import { cn } from '@/lib/utils';
import { forwardRef } from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'brand' | 'secondary' | 'ghost' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'brand', size = 'md', loading, children, disabled, ...props }, ref) => {
    return (
      <button
        ref={ref}
        disabled={disabled || loading}
        className={cn(
          'relative inline-flex items-center justify-center font-semibold rounded-2xl transition-all duration-200 select-none',
          'active:scale-[0.97] disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100',
          variant === 'brand' && [
            'brand-gradient text-white shadow-lg',
            'hover:opacity-90 hover:shadow-orange-500/20 hover:shadow-xl',
            !disabled && !loading && 'animate-pulse-glow',
          ],
          variant === 'secondary' && 'bg-white/[0.06] text-white hover:bg-white/[0.1] border border-white/[0.08]',
          variant === 'ghost' && 'text-[#8b8ba8] hover:text-white hover:bg-white/[0.05]',
          variant === 'outline' && 'border border-white/[0.12] text-white hover:bg-white/[0.05]',
          size === 'sm' && 'h-9 px-4 text-sm gap-1.5',
          size === 'md' && 'h-12 px-6 text-base gap-2',
          size === 'lg' && 'h-14 px-8 text-lg gap-2.5',
          className
        )}
        {...props}
      >
        {loading ? (
          <span className="flex items-center gap-2">
            <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
            {children}
          </span>
        ) : (
          children
        )}
      </button>
    );
  }
);
Button.displayName = 'Button';
