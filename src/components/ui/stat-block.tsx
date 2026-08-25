import { cn } from '@/lib/utils';

interface StatBlockProps {
  value: string;
  label: string;
  className?: string;
}

export function StatBlock({ value, label, className }: StatBlockProps) {
  return (
    <div className={cn('text-center', className)}>
      <div className="font-mono text-xl md:text-2xl lg:text-3xl lg:text-5xl font-medium tracking-tight text-accent mb-3">
        {value}
      </div>
      <div className="font-mono text-xs uppercase tracking-[0.04em] text-text-secondary">
        {label}
      </div>
    </div>
  );
}


