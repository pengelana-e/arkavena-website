'use client';
import { useState, useEffect } from 'react';
import { MessageCircle } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export function AssessmentLoadingFallback() {
  const [showWA, setShowWA] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowWA(true);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="h-64 flex flex-col items-center justify-center text-text-secondary">
      <p className="mb-4">Loading form...</p>
      {showWA && (
         <Link href="https://wa.me/6285128071580" target="_blank">
           <Button className="flex items-center gap-2 bg-[var(--gold-500)] text-[var(--navy-950)] hover:bg-[var(--gold-400)]">
             <MessageCircle className="w-4 h-4" /> Hubungi via WhatsApp
           </Button>
         </Link>
      )}
    </div>
  );
}

