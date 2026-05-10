import { cn } from '@/lib/utils';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'brand' | 'success' | 'muted';
  className?: string;
}

export function Badge({ children, variant = 'default', className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium',
        variant === 'default' && 'bg-white/[0.07] text-[#8b8ba8] border border-white/[0.07]',
        variant === 'brand' && 'bg-orange-500/10 text-orange-400 border border-orange-500/20',
        variant === 'success' && 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20',
        variant === 'muted' && 'bg-white/[0.04] text-[#8b8ba8]',
        className
      )}
    >
      {children}
    </span>
  );
}
