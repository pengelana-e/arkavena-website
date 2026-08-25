import { Metadata } from 'next';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { SectionShell } from '@/components/ds/layout/SectionShell';
import { FadeIn } from '@/components/shared/fade-in';
import { projectsData } from '@/content/projects';

export const metadata: Metadata = {
  title: 'Rekam Jejak Proyek — ARKAVENA',
  description:
    'Daftar proyek pembangunan dan perawatan properti yang dikerjakan tim ARKAVENA sejak 2018.',
};

export default function PortfolioPage() {
  return (
    <>
      {/* SECTION 01: HERO */}
      <SectionShell ground="light" seam rhythm="open">
          <FadeIn>
            <div className="max-w-4xl">
              <span className="inline-block text-2xs font-bold tracking-widest uppercase text-text-secondary mb-8">
                Rekam Jejak
              </span>
              <h1 className="text-xl md:text-2xl lg:text-4xl font-display font-bold text-text leading-[1.05] tracking-tight mb-8">
                Rekam Jejak, Bukan Klaim.
                <br />
                <span className="text-text-secondary">Hanya Proyek Yang Benar-Benar Kami Kerjakan.</span>
              </h1>
              <div className="text-xl text-text-secondary leading-relaxed font-inter max-w-3xl space-y-6">
                <p>
                  Berikut proyek yang ditangani tim ARKAVENA sejak 2018. Kami tidak
                  mencantumkan angka hasil, nama klien, atau testimoni sebelum
                  memperoleh verifikasi dan izin publikasi tertulis dari pemilik proyek.
                </p>
                <p>
                  Dokumentasi lengkap tiap proyek &mdash; ruang lingkup, kondisi awal,
                  pendekatan pengendalian, dan hasilnya &mdash; sedang disiapkan dan akan
                  terbit bertahap.
                </p>
              </div>
            </div>
          </FadeIn>
        </SectionShell>

      {/* SECTION 02: PROJECTS */}
      <SectionShell ground="light" seam rhythm="open">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-surface-alt border border-border">
            {projectsData.map((project) => (
              <FadeIn key={project.slug}>
                <div className="bg-surface p-8 sm:p-10 h-full flex flex-col">
                  <p className="font-[family-name:var(--font-ibm-plex-mono)] text-sm text-text-secondary mb-4">
                    {project.year}
                  </p>
                  <h2 className="text-xl font-display font-bold text-text mb-3 leading-snug">
                    {project.title}
                  </h2>
                  <p className="text-text-secondary leading-relaxed mb-6 flex-grow">
                    {project.scope}
                  </p>
                  <div className="mt-auto pt-6 border-t border-border flex items-center justify-between gap-4">
                    <span className="text-2xs font-bold tracking-widest uppercase text-text-secondary">
                      {project.category}
                    </span>
                    <span className="text-sm text-text-secondary">{project.location}</span>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </SectionShell>

      {/* SECTION 03: CTA */}
      <SectionShell ground="light" seam rhythm="open">
          <FadeIn>
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-xl md:text-2xl lg:text-4xl font-display font-bold text-text leading-[1.1] tracking-tight mb-8">
                Mari Diskusikan Proyek Anda.
              </h2>
              <Button size="lg">
                <Link href="/assessment">Jadwalkan Diskusi</Link>
              </Button>
            </div>
          </FadeIn>
        </SectionShell>
    </>
  );
}

