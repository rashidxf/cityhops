'use client';

import { cn } from '@/lib/utils';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
}

export function Logo({ className, size = 'md', showText = true }: LogoProps) {
  const sizes = { sm: 28, md: 36, lg: 48 };
  const s = sizes[size];

  return (
    <div className={cn('flex items-center gap-2.5', className)}>
      <svg width={s} height={s} viewBox="0 0 48 48" fill="none">
        <defs>
          <linearGradient id="logo-grad" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ff6b35" />
            <stop offset="100%" stopColor="#f7b733" />
          </linearGradient>
        </defs>
        <rect width="48" height="48" rx="14" fill="url(#logo-grad)" />
        <path
          d="M14 16 C14 16 22 14 26 20 C30 26 22 32 28 36 C34 40 38 36 38 36"
          stroke="white"
          strokeWidth="3.5"
          strokeLinecap="round"
          fill="none"
        />
        <circle cx="14" cy="16" r="3" fill="white" />
        <circle cx="38" cy="36" r="3" fill="white" />
        <circle cx="28" cy="26" r="2" fill="white" fillOpacity="0.6" />
      </svg>
      {showText && (
        <span
          className={cn(
            'font-bold tracking-tight',
            size === 'sm' && 'text-base',
            size === 'md' && 'text-xl',
            size === 'lg' && 'text-3xl'
          )}
        >
          Flow<span className="brand-text">Route</span>
        </span>
      )}
    </div>
  );
}
