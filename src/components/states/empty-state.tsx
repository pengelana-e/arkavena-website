import * as React from 'react';
import { cn } from '@/lib/utils';
import { Button } from '../ui/button';

export interface EmptyStateProps extends React.HTMLAttributes<HTMLDivElement> {
  icon: React.ReactNode;
  title: string;
  description: string;
  actionText?: string;
  onAction?: () => void;
}

export function EmptyState({
  icon,
  title,
  description,
  actionText,
  onAction,
  className,
  ...props
}: EmptyStateProps) {
  return (
    <div 
      className={cn('flex flex-col items-center justify-center p-12 text-center border border-dashed border-border rounded-lg bg-white/50', className)}
      {...props}
    >
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-text-secondary shadow-sm mb-4">
        {icon}
      </div>
      <h3 className="font-display text-lg font-semibold text-text mb-2">{title}</h3>
      <p className="text-text-secondary text-sm max-w-sm mb-6">{description}</p>
      {actionText && onAction && (
        <Button variant="primary" onClick={onAction}>
          {actionText}
        </Button>
      )}
    </div>
  );
}


