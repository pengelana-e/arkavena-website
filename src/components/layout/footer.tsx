'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Container } from '@/components/ui/container';

const columns = [
  {
    title: 'Layanan',
    links: [
      ['Residential', '/residential'],
      ['Facility Care', '/facility-care'],
      ['Portofolio Proyek', '/portfolio'],
      ['ProjectView', '/projectview'],
    ],
  },
  {
    title: 'Perusahaan',
    links: [
      ['Profil Perusahaan ARKAVENA', 'https://arkavena.com/'],
      ['Tentang Kami', '/tentang'],
      ['LinkedIn ARKAVENA', 'https://www.linkedin.com/company/arkavena/'],
      ['Trust Center', '/trust-center'],
      ['Hubungi Kami', '/kontak'],
    ],
  },
] as const;

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="arka-grid border-t border-border-inverse bg-[var(--bg-inverse-deep)] text-text-inverse">
      <Container className="grid gap-[var(--rhythm-block)] py-[var(--rhythm-section)] md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Image
            src="/logo.png"
            alt="ARKAVENA Construction & Facility Care"
            width={200}
            height={60}
            className="h-12 w-auto object-contain"
            unoptimized
          />
          <p className="mt-6 max-w-[34ch] text-sm leading-relaxed text-text-inverse-secondary">
            Kami percaya bahwa proyek terbaik lahir dari proses yang dapat dipertanggungjawabkan. ARKAVENA membantu pemilik properti menjaga setiap keputusan, biaya, kualitas, dan progres tetap berada dalam kendali.
          </p>
        </div>

        {columns.map((column) => (
          <div key={column.title}>
            <h2 className="font-display text-base font-semibold text-text-inverse">
              {column.title}
            </h2>
            <ul className="mt-7 space-y-4">
              {column.links.map(([label, href]) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="border-0 text-sm text-text-inverse-secondary transition-colors hover:text-[var(--gold-400)]"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div>
          <h2 className="font-display text-base font-semibold text-text-inverse">Newsletter</h2>
          <p className="mt-7 text-sm leading-relaxed text-text-inverse-secondary">
            Dapatkan panduan tentang pengelolaan proyek konstruksi dan perawatannya.
          </p>
          <form className="mt-5 flex flex-col gap-3" onSubmit={(event) => event.preventDefault()}>
            <label htmlFor="footer-email" className="sr-only">Alamat email</label>
            <input
              id="footer-email"
              type="email"
              placeholder="Masukkan alamat email"
              className="min-h-[46px] rounded-sm border border-border-inverse bg-[rgb(255_255_255_/_0.04)] px-4 py-3 text-base text-text-inverse placeholder:text-text-inverse-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring-inverse)]"
            />
            <button
              type="submit"
              className="min-h-[46px] rounded-sm border border-transparent bg-[var(--btn-primary-bg)] px-[22px] py-[13px] font-display text-base font-medium leading-tight text-[var(--btn-primary-fg)] transition-colors hover:bg-[var(--btn-primary-bg-hover)]"
            >
              Berlangganan
            </button>
          </form>
        </div>
      </Container>

      <Container className="border-t border-border-inverse py-7 font-mono text-2xs tracking-meta text-text-inverse-secondary">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <p>&copy; {currentYear} ARKAVENA. All rights reserved.</p>
          <nav className="flex flex-wrap items-center gap-4 sm:ml-auto">
            <Link href="/kebijakan-privasi" className="border-0 text-inherit">Kebijakan Privasi</Link>
            <span aria-hidden="true">•</span>
            <Link href="/syarat-ketentuan" className="border-0 text-inherit">Syarat &amp; Ketentuan</Link>
          </nav>
        </div>
      </Container>
    </footer>
  );
}
