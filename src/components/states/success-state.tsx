import * as React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '../ui/button';

export interface SuccessStateProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string;
  message: string;
  actionText?: string;
  onAction?: () => void;
}

export function SuccessState({
  title,
  message,
  actionText,
  onAction,
  className,
  ...props
}: SuccessStateProps) {
  return (
    <div 
      className={cn('flex flex-col items-center justify-center p-8 text-center rounded-lg bg-[var(--signal-ok)]/5 border border-[var(--signal-ok)]/20', className)}
      {...props}
    >
      <div className="h-12 w-12 rounded-full bg-[var(--signal-ok)]/10 flex items-center justify-center mb-4">
        <CheckCircle2 className="h-6 w-6 text-[var(--signal-ok)]" />
      </div>
      <h3 className="font-display text-lg font-semibold text-text mb-2">{title}</h3>
      <p className="text-text-secondary text-sm max-w-sm mb-6">{message}</p>
      {actionText && onAction && (
        <Button variant="primary" onClick={onAction}>
          {actionText}
        </Button>
      )}
    </div>
  );
}


