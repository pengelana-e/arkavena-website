'use client';

import * as React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowRight, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { conversionSystem } from '@/config/conversion';

interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
  items: { label: string; href: string }[];
}

export function MobileNav({ isOpen, onClose, items }: MobileNavProps) {
  const pathname = usePathname();

  React.useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    if (!isOpen) return;
    const handleKey = (event: KeyboardEvent) => event.key === 'Escape' && onClose();
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, onClose]);

  React.useEffect(() => {
    if (isOpen) onClose();
    // Close only after navigation changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  if (!isOpen) return null;

  return (
    <div
      data-theme="inverse"
      className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-[var(--bg-inverse-deep)]"
      role="dialog"
      aria-modal="true"
      aria-label="Navigasi utama"
    >
      <div className="flex h-20 flex-none items-center border-b border-border-inverse px-[var(--gutter-page)]">
        <Link href="/" onClick={onClose} className="border-0">
          <Image
            src="/logo.png"
            alt="ARKAVENA"
            width={160}
            height={48}
            className="h-9 w-auto object-contain"
            unoptimized
          />
        </Link>
        <button
          type="button"
          className="ml-auto flex h-11 w-11 items-center justify-center border-0 bg-transparent text-text-inverse"
          onClick={onClose}
          aria-label="Tutup menu"
        >
          <X className="h-6 w-6" strokeWidth={1.5} />
        </button>
      </div>

      <nav className="flex-1 py-6">
        {items.map((item) => {
          const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClose}
              className={cn(
                'flex min-h-14 items-center border-0 border-b border-border-inverse border-l-2 px-[var(--gutter-page)] font-display text-xl font-medium text-text-inverse-secondary no-underline',
                isActive && 'border-l-accent text-text-inverse'
              )}
            >
              {item.label}
              <ArrowRight className="ml-auto h-4 w-4 opacity-50" strokeWidth={1.5} />
            </Link>
          );
        })}
      </nav>

      <div className="flex-none px-[var(--gutter-page)] pb-10 pt-6">
        <Link
          href="/konsultasi-proyek"
          onClick={onClose}
          className="flex min-h-[54px] w-full items-center justify-center rounded-sm border border-transparent bg-[var(--btn-primary-bg)] px-[30px] py-4 font-display text-lg font-medium leading-tight text-[var(--btn-primary-fg)] no-underline"
        >
          {conversionSystem.consultation.label}
        </Link>
      </div>
    </div>
  );
}
