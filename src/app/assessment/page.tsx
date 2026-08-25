import { Metadata } from 'next';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { SectionShell } from '@/components/ds/layout/SectionShell';
import { FadeIn } from '@/components/shared/fade-in';
import { Suspense } from 'react';
import { CheckCircle2, ArrowDown } from 'lucide-react';
import AssessmentForm from '@/components/assessment/AssessmentForm';
import { AssessmentLoadingFallback } from '@/components/assessment/AssessmentLoadingFallback';

export const metadata: Metadata = {
  title: 'Project Assessment — ARKAVENA',
  description: 'Sebelum memulai proyek, pastikan proyek Anda sudah siap. Evaluasi kesiapan proyek Anda bersama ARKAVENA.',
};

export default function AssessmentPage() {
  return (
    <>
      {/* SECTION 01: HERO */}
      <SectionShell ground="light" seam rhythm="open">
          <div className="grid lg:grid-cols-12 gap-16">
            <div className="lg:col-span-6">
              <FadeIn>
                <span className="inline-block text-2xs font-[family-name:var(--font-ibm-plex-mono)] font-bold tracking-widest uppercase text-text-secondary mb-8">
                  Project Readiness Assessment
                </span>
                <h1 className="text-xl md:text-2xl lg:text-4xl font-display font-bold text-text leading-[1.05] tracking-tight mb-8">
                  Sebelum Memulai Proyek,
                  <br /><span className="text-text-secondary">Pastikan Proyek Anda Sudah Siap.</span>
                </h1>
                <div className="text-lg text-text-secondary leading-relaxed font-[family-name:var(--font-inter)] mb-8 space-y-6">
                  <p>Banyak proyek mengalami kendala bukan karena pelaksanaannya. Tetapi karena persiapannya.</p>
                  <p>Assessment ini membantu Anda memahami kondisi proyek saat ini dan mengetahui apa saja yang masih perlu dipersiapkan sebelum pembangunan dimulai.</p>
                </div>

                <div className="mt-16">
                  <h3 className="text-xl font-display font-bold text-text mb-6">Apa Yang Akan Anda Dapatkan?</h3>
                  <div className="space-y-4">
                    {[
                      "Gambaran kesiapan proyek",
                      "Area yang perlu dipersiapkan",
                      "Potensi risiko",
                      "Rekomendasi langkah berikutnya",
                      "Kesempatan berdiskusi bersama tim ARKAVENA"
                    ].map((item, idx) => (
                      <div key={idx} className="flex items-start gap-3">
                        <CheckCircle2 className="w-6 h-6 text-text-secondary shrink-0" />
                        <span className="text-text-secondary font-medium">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-16 p-8 bg-surface border border-border rounded-xl">
                  <h3 className="text-sm font-[family-name:var(--font-ibm-plex-mono)] font-bold tracking-widest uppercase text-text-secondary mb-6">Assessment Mencakup</h3>
                  <div className="space-y-4 text-text font-medium">
                    <p>Apakah lahan sudah siap?</p>
                    <ArrowDown className="w-4 h-4 text-text-secondary" />
                    <p>Apakah desain sudah tersedia?</p>
                    <ArrowDown className="w-4 h-4 text-text-secondary" />
                    <p>Apakah anggaran sudah ditentukan?</p>
                    <ArrowDown className="w-4 h-4 text-text-secondary" />
                    <p>Apakah target waktu sudah jelas?</p>
                    <ArrowDown className="w-4 h-4 text-text-secondary" />
                    <p>Apa tantangan terbesar proyek Anda?</p>
                  </div>
                </div>
              </FadeIn>
            </div>

            <div className="lg:col-span-6">
              <FadeIn delay={200}>
                <div className="bg-surface border border-border rounded-2xl p-8 lg:p-10 shadow-sm sticky top-32">
                  <div className="mb-8">
                    <h2 className="text-2xl font-display font-bold text-text mb-2">Ceritakan Proyek Anda.</h2>
                    <p className="text-text-secondary">Semakin lengkap informasi yang Anda berikan, semakin baik kami memahami kebutuhan proyek Anda.</p>
                  </div>
                  <Suspense fallback={<AssessmentLoadingFallback />}>
                    <AssessmentForm />
                  </Suspense>
                </div>
              </FadeIn>
            </div>
          </div>
        </SectionShell>
    </>
  );
}

