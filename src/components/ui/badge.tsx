import * as React from 'react';
import { cn } from '@/lib/utils';

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'success' | 'warning' | 'error' | 'neutral';
}

export function Badge({ className, variant = 'default', ...props }: BadgeProps) {
  const variants = {
    default: 'bg-[var(--bg-inverse)] text-text-inverse',
    success: 'bg-[var(--signal-ok)]/10 text-[var(--signal-ok)] border border-[var(--signal-ok)]/20',
    warning: 'bg-[var(--signal-hold)]/10 text-[var(--signal-hold)] border border-[var(--signal-hold)]/20',
    error: 'bg-[var(--signal-risk)]/10 text-[var(--signal-risk)] border border-[var(--signal-risk)]/20',
    neutral: 'bg-white text-text-secondary border border-border',
  };

  return (
    <div
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2',
        variants[variant],
        className
      )}
      {...props}
    />
  );
}


