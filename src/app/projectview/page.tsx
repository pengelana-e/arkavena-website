import { Metadata } from 'next';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { SectionShell } from '@/components/ds/layout/SectionShell';
import { FadeIn } from '@/components/shared/fade-in';
import { ProjectViewPreview } from '@/components/home/projectview-preview';
import { 
  ArrowRight, CheckCircle2,
  CalendarDays, Image as ImageIcon, GitMerge, FileText, Settings2, FileSignature 
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'ProjectView — ARKAVENA',
  description: 'Tetap mengetahui perkembangan proyek tanpa harus selalu berada di lokasi. ProjectView adalah bukti transparansi kami.',
};

export default function ProjectViewPage() {
  return (
    <>
      {/* SECTION 01: HERO */}
      <SectionShell ground="dark" seam rhythm="open" grid innerStyle={{ paddingTop: "calc(var(--rhythm-section-open) + 72px)" }}>
          <FadeIn>
            <div className="max-w-4xl">
              <span className="mb-8 inline-block font-mono text-2xs font-medium tracking-meta text-text-accent">
                Project Transparency System
              </span>
              <h1 className="mb-8 font-display text-[length:var(--step-h1)] font-semibold leading-tight tracking-tight text-text-inverse">
                Tetap mengetahui perkembangan proyek,
                <br /><span className="text-text-inverse-secondary">tanpa harus selalu berada di lokasi.</span>
              </h1>
              <div className="mb-8 max-w-3xl space-y-6 text-[length:var(--step-lede)] leading-normal text-text-inverse-secondary">
                <p>Kami percaya bahwa pemilik proyek tidak seharusnya menunggu laporan untuk mengetahui apa yang sedang terjadi.</p>
                <p>Melalui sistem ProjectView, setiap perkembangan proyek didokumentasikan secara terstruktur sehingga Anda mengetahui progres, keputusan, perubahan, dan kondisi lapangan dengan lebih jelas.</p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="w-full sm:w-auto">
                  <Link href="#preview">Lihat Contoh Laporan</Link>
                </Button>
                <Button size="lg" variant="secondary" className="w-full sm:w-auto">
                  <Link href="/assessment">Diskusikan Proyek Anda</Link>
                </Button>
              </div>
            </div>
          </FadeIn>
        </SectionShell>

      {/* PREVIEW SECTION */}
      <SectionShell ground="light" seam rhythm="open">
          <FadeIn>
            <div className="mb-16">
              <h2 className="text-xl md:text-2xl font-display font-bold text-text tracking-tight">
                Simulasi ProjectView
              </h2>
            </div>
            <ProjectViewPreview />
          </FadeIn>
        </SectionShell>

      {/* SECTION 02: APA YANG BISA ANDA PANTAU */}
      <SectionShell ground="dark" rhythm="open">
          <FadeIn>
            <div className="mb-16 max-w-3xl">
              <h2 className="font-display text-[length:var(--step-h2)] font-semibold leading-tight tracking-tight text-text-inverse">
                Apa yang bisa Anda pantau
              </h2>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-surface/10 border border-white/10">
              {[
                { title: "Status Proyek", desc: "Kondisi proyek hari ini dalam satu kalimat yang jelas \u2014 bukan angka yang perlu Anda tafsirkan sendiri.", icon: CalendarDays },
                { title: "Dokumentasi Lapangan", desc: "Foto kondisi terbaru dari lokasi, dengan tanggalnya.", icon: ImageIcon },
                { title: "Tahapan Pekerjaan", desc: "Tahap yang sudah selesai dan tahap berikutnya, dengan nama pekerjaannya.", icon: GitMerge },
                { title: "Catatan Lapangan", desc: "Informasi penting dari tim proyek, ditulis dengan bahasa yang bisa dipahami.", icon: FileText },
                { title: "Persetujuan Perubahan", desc: "Setiap perubahan beserta dampak biaya dan waktunya \u2014 menunggu keputusan Anda sebelum dikerjakan.", icon: Settings2 },
                { title: "Status Termin", desc: "Termin yang sudah dibayar, termin berikutnya, dan apa yang memicunya.", icon: FileSignature }
              ].map((item, idx) => (
                <div key={idx} className="bg-[var(--bg-inverse)] p-8 lg:p-10">
                  <div className="mb-8 flex h-12 w-12 items-center justify-center border border-border-inverse text-text-accent">
                    <item.icon className="w-6 h-6" />
                  </div>
                  <h3 className="mb-4 font-display text-xl font-medium text-text-inverse">{item.title}</h3>
                  <p className="leading-relaxed text-text-inverse-secondary">{item.desc}</p>
                </div>
              ))}
            </div>
          </FadeIn>
        </SectionShell>

      {/* SECTION 03: MENGAPA TRANSPARANSI ITU PENTING? */}
      <SectionShell ground="light" seam rhythm="open">
          <FadeIn>
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-xl md:text-2xl lg:text-3xl font-display font-bold text-text leading-[1.1] tracking-tight mb-12">
                Mengapa Transparansi Itu Penting?
              </h2>
              <div className="text-lg text-text-secondary leading-relaxed space-y-6 mb-16">
                <p>Semakin besar nilai investasi sebuah proyek, semakin penting pemilik proyek mengetahui apa yang sedang terjadi.</p>
                <p>Kami percaya bahwa kepercayaan dibangun melalui visibilitas, bukan asumsi.</p>
              </div>
              <Button size="lg">
                <Link href="/assessment">Jadwalkan Demo ProjectView</Link>
              </Button>
            </div>
          </FadeIn>
        </SectionShell>
    </>
  );
}

