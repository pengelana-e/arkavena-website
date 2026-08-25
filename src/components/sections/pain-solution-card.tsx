import * as React from 'react';
import { Card, CardContent } from '../ui/card';
import { AlertCircle, CheckCircle2 } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface PainSolutionCardProps {
  painPoint: string;
  solution: string;
  className?: string;
}

export function PainSolutionCard({ painPoint, solution, className }: PainSolutionCardProps) {
  return (
    <Card className={cn('overflow-hidden', className)}>
      <div className="grid md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#E8DED0]">
        <CardContent className="p-6 bg-white">
          <div className="flex items-start gap-4">
            <div className="mt-1 bg-[var(--signal-risk)]/10 p-2 rounded-full text-[var(--signal-risk)]">
              <AlertCircle className="h-5 w-5" />
            </div>
            <div>
              <h4 className="font-display font-semibold text-[var(--signal-risk)] mb-2">Masalah Umum</h4>
              <p className="text-text-secondary text-sm leading-relaxed">{painPoint}</p>
            </div>
          </div>
        </CardContent>
        <CardContent className="p-6 bg-white">
          <div className="flex items-start gap-4">
            <div className="mt-1 bg-[var(--signal-ok)]/10 p-2 rounded-full text-[var(--signal-ok)]">
              <CheckCircle2 className="h-5 w-5" />
            </div>
            <div>
              <h4 className="font-display font-semibold text-[var(--signal-ok)] mb-2">Kontrol ARKAVENA</h4>
              <p className="text-text text-sm leading-relaxed font-medium">{solution}</p>
            </div>
          </div>
        </CardContent>
      </div>
    </Card>
  );
}


