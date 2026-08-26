'use client';

import * as React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Container } from '@/components/ui/container';
import { MobileNav } from '@/components/layout/mobile-nav';
import { conversionSystem } from '@/config/conversion';

export const navItems = [
  { label: 'Layanan', href: '/layanan' },
  { label: 'Sektor', href: '/sektor' },
  { label: 'Wilayah', href: '/wilayah' },
  { label: 'Panduan', href: '/panduan' },
  { label: 'Tentang', href: '/tentang' },
  { label: 'Kontak', href: '/kontak' },
];

export function Header() {
  const [isScrolled, setIsScrolled] = React.useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const pathname = usePathname();
  const isHome = pathname === '/';

  React.useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-40 border-b border-border-inverse transition-colors duration-200',
          isHome && !isScrolled
            ? 'bg-[rgb(14_22_38_/_0.82)] backdrop-blur-md'
            : 'bg-[rgb(14_22_38_/_0.96)] backdrop-blur-md'
        )}
      >
        <Container className="flex h-20 items-center gap-8">
          <Link
            href="/"
            className="flex flex-none items-center border-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--focus-ring-inverse)]"
          >
            <Image
              src="/logo.png"
              alt="ARKAVENA Construction & Facility Care"
              width={180}
              height={50}
              className="h-10 w-auto object-contain"
              loading="eager"
              unoptimized
            />
          </Link>

          <nav className="ml-auto hidden items-center gap-[clamp(20px,2.2vw,38px)] lg:flex">
            {navItems.map((item) => {
              const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    'border-0 border-b-2 py-1 font-display text-sm font-medium text-text-inverse-secondary transition-colors hover:text-text-inverse',
                    isActive && 'border-accent text-text-inverse'
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <Link
            href="/konsultasi-proyek"
            className="hidden min-h-[38px] items-center justify-center rounded-sm border border-transparent bg-[var(--btn-primary-bg)] px-[15px] py-[9px] font-display text-sm font-medium leading-tight text-[var(--btn-primary-fg)] no-underline transition-colors hover:bg-[var(--btn-primary-bg-hover)] lg:inline-flex"
          >
            {conversionSystem.consultation.label}
          </Link>

          <button
            type="button"
            className="ml-auto flex min-h-11 min-w-11 items-center justify-center border-0 bg-transparent text-text-inverse lg:hidden"
            onClick={() => setMobileMenuOpen(true)}
            aria-expanded={mobileMenuOpen}
            aria-label="Buka menu"
          >
            <Menu className="h-6 w-6" strokeWidth={1.5} />
          </button>
        </Container>
      </header>

      <MobileNav
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        items={navItems}
      />
    </>
  );
}
