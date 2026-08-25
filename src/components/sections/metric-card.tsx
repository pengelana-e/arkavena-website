import * as React from 'react';
import { Card, CardContent } from '../ui/card';
import { cn } from '@/lib/utils';

export interface MetricCardProps {
  label: string;
  value: string;
  trend?: {
    value: string;
    isPositive: boolean;
  };
  icon?: React.ReactNode;
  className?: string;
}

export function MetricCard({ label, value, trend, icon, className }: MetricCardProps) {
  return (
    <Card className={cn('bg-white', className)}>
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h4 className="text-sm font-medium text-text-secondary">{label}</h4>
          {icon && <div className="text-accent">{icon}</div>}
        </div>
        <div className="flex items-baseline gap-2">
          <span className="font-display text-3xl font-bold text-text">{value}</span>
          {trend && (
            <span 
              className={cn(
                "text-xs font-medium px-2 py-0.5 rounded-full",
                trend.isPositive ? "bg-[var(--signal-ok)]/10 text-[var(--signal-ok)]" : "bg-[var(--signal-risk)]/10 text-[var(--signal-risk)]"
              )}
            >
              {trend.value}
            </span>
          )}
        </div>
      </CardContent>
    </Card>
  );
}


