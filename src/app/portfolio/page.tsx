import { Metadata } from 'next';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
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
      <section className="bg-[#ECE8E1] pt-40 pb-24 border-b border-[#C9C3B8]">
        <Container>
          <FadeIn>
            <div className="max-w-4xl">
              <span className="inline-block text-[11px] font-bold tracking-widest uppercase text-[#3F4954] mb-8">
                Rekam Jejak
              </span>
              <h1 className="text-xl md:text-2xl lg:text-4xl font-[family-name:var(--font-space-grotesk)] font-bold text-[#14171B] leading-[1.05] tracking-tight mb-8">
                Rekam Jejak, Bukan Klaim.
                <br />
                <span className="text-[#3F4954]">Hanya Proyek Yang Benar-Benar Kami Kerjakan.</span>
              </h1>
              <div className="text-xl text-[#3F4954] leading-relaxed font-inter max-w-3xl space-y-6">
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
        </Container>
      </section>

      {/* SECTION 02: PROJECTS */}
      <section className="py-24 bg-[#ECE8E1] border-b border-[#C9C3B8]">
        <Container>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-[#C9C3B8] border border-[#C9C3B8]">
            {projectsData.map((project) => (
              <FadeIn key={project.slug}>
                <div className="bg-[#ECE8E1] p-8 sm:p-10 h-full flex flex-col">
                  <p className="font-[family-name:var(--font-ibm-plex-mono)] text-sm text-[#3F4954] mb-4">
                    {project.year}
                  </p>
                  <h2 className="text-xl font-[family-name:var(--font-space-grotesk)] font-bold text-[#14171B] mb-3 leading-snug">
                    {project.title}
                  </h2>
                  <p className="text-[#3F4954] leading-relaxed mb-6 flex-grow">
                    {project.scope}
                  </p>
                  <div className="mt-auto pt-6 border-t border-[#C9C3B8] flex items-center justify-between gap-4">
                    <span className="text-[11px] font-bold tracking-widest uppercase text-[#3F4954]">
                      {project.category}
                    </span>
                    <span className="text-sm text-[#3F4954]">{project.location}</span>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </Container>
      </section>

      {/* SECTION 03: CTA */}
      <section className="py-32 bg-[#ECE8E1]">
        <Container>
          <FadeIn>
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-xl md:text-2xl lg:text-4xl font-[family-name:var(--font-space-grotesk)] font-bold text-[#14171B] leading-[1.1] tracking-tight mb-8">
                Mari Diskusikan Proyek Anda.
              </h2>
              <Button size="lg">
                <Link href="/assessment">Jadwalkan Diskusi</Link>
              </Button>
            </div>
          </FadeIn>
        </Container>
      </section>
    </>
  );
}
