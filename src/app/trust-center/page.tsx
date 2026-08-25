import { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { SectionShell } from '@/components/ds/layout/SectionShell';
import { FadeIn } from '@/components/shared/fade-in';
import { CheckCircle2, ShieldCheck, FileText, Activity } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Trust Center — ARKAVENA',
  description: 'Struktur kontrak, standar mutu, kepatuhan keselamatan (HSE), serta kebijakan garansi dan retensi yang mengatur operasional ARKAVENA.',
};

export default function TrustCenterPage() {
  return (
    <>
      {/* SECTION 01: HERO */}
      <SectionShell ground="dark" rhythm="open" seam className="relative overflow-hidden" innerStyle={{ paddingTop: "calc(var(--rhythm-section-open) + 72px)" }}>
        <div className="absolute inset-0">
          <Image
            src="/images/hero_trust_v5.jpg"
            alt="Inspeksi Standar & Kualitas Struktur ARKAVENA"
            fill
            className="pointer-events-none object-cover opacity-25"
            priority
            sizes="100vw"
          />
        </div>
        <div className="relative z-10">
          <FadeIn>
            <div className="max-w-4xl">
              <span className="mb-8 inline-block font-mono text-2xs font-medium tracking-meta text-text-accent">
                Trust & Compliance
              </span>
              <h1 className="mb-8 font-display text-[length:var(--step-h1)] font-semibold leading-tight tracking-tight text-text-inverse">
                Kepercayaan dibangun
                <br /><span className="text-text-inverse-secondary">dengan transparansi dan kepatuhan.</span>
              </h1>
              <div className="text-xl text-text-inverse-secondary leading-relaxed font-inter max-w-3xl space-y-6">
                <p>Pusat informasi mengenai skema kontrak, standar mutu pekerjaan, kepatuhan keselamatan (HSE), serta kebijakan garansi dan retensi kami.</p>
              </div>
            </div>
          </FadeIn></div></SectionShell>

      {/* SECTION 02: CONTENT */}
      <SectionShell ground="light" seam rhythm="open">
          <div className="grid lg:grid-cols-12 gap-16">
            
            {/* SIDEBAR NAVIGATION */}
            <div className="lg:col-span-4">
              <FadeIn>
                <div className="sticky top-32">
                  <h3 className="text-2xs font-bold tracking-widest uppercase text-text-secondary mb-6 border-b border-border pb-4">
                    Navigasi Kebijakan
                  </h3>
                  <ul className="space-y-4 font-medium text-text-secondary">
                    <li><a href="#sertifikasi" className="hover:text-text transition-colors">Struktur Kontrak</a></li>
                    <li><a href="#kualitas" className="hover:text-text transition-colors">Standar Mutu (Quality)</a></li>
                    <li><a href="#keselamatan" className="hover:text-text transition-colors">HSE & Keselamatan</a></li>
                    <li><a href="#garansi" className="hover:text-text transition-colors">Garansi & Retensi</a></li>
                  </ul>
                </div>
              </FadeIn>
            </div>

            {/* MAIN CONTENT */}
            <div className="lg:col-span-8 space-y-24">
              
              <FadeIn delay={100}>
                <div id="sertifikasi" className="scroll-mt-32">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="border border-border p-3 text-text-accent">
                      <FileText className="w-6 h-6 text-text" />
                    </div>
                    <h2 className="font-display text-[length:var(--step-h3)] font-semibold text-text tracking-tight">Struktur kontrak</h2>
                  </div>
                  <div className="text-lg text-text-secondary leading-relaxed space-y-6 mb-8">
                    <p>ARKAVENA menyediakan dua skema kontrak, disesuaikan dengan kebutuhan administrasi masing-masing klien. Skema mana yang berlaku ditentukan sejak tahap penawaran dan tercantum jelas di kontrak &mdash; bukan disepakati di tengah jalan.</p>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="border border-border bg-surface p-6">
                      <h4 className="text-2xs font-bold tracking-widest uppercase text-text-secondary mb-2">Skema A</h4>
                      <p className="mb-2 font-display text-lg font-medium text-text">Kontrak langsung</p>
                      <p className="text-sm text-text-secondary">Untuk pemilik properti perorangan yang tidak memerlukan faktur pajak. Pekerjaan dikontrakkan langsung tanpa komponen PPN, sehingga nilai yang dibayarkan klien lebih efisien.</p>
                    </div>
                    <div className="border border-border bg-surface p-6">
                      <h4 className="text-2xs font-bold tracking-widest uppercase text-text-secondary mb-2">Skema B</h4>
                      <p className="mb-2 font-display text-lg font-medium text-text">Kontrak badan usaha</p>
                      <p className="text-sm text-text-secondary">Untuk perusahaan, yayasan, dan institusi yang memerlukan faktur pajak dan dokumen pengadaan formal. Dijalankan melalui entitas badan usaha ARKAVENA.</p>
                    </div>
                  </div>
                  <div className="mt-6 border-l-2 border-[var(--gold-500)] bg-[var(--bg-inverse)] p-6">
                    <p className="text-sm text-white/70 leading-relaxed">
                      Kami menyampaikan skema yang berlaku untuk proyek Anda sejak percakapan pertama, sebelum angka penawaran dibahas. Bila kebutuhan administrasi Anda tidak dapat kami penuhi, kami menyampaikannya di awal &mdash; bukan setelah negosiasi berjalan.
                    </p>
                  </div>
                </div>
              </FadeIn>

              <FadeIn delay={150}>
                <div id="kualitas" className="scroll-mt-32">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="border border-border p-3 text-text-accent">
                      <ShieldCheck className="w-6 h-6 text-text" />
                    </div>
                    <h2 className="font-display text-[length:var(--step-h3)] font-semibold text-text tracking-tight">Manajemen mutu dan material</h2>
                  </div>
                  <div className="text-lg text-text-secondary leading-relaxed space-y-6">
                    <p>Setiap penerimaan material utama di lapangan wajib melalui pemeriksaan kesesuaian dengan Rencana Anggaran Biaya (RAB) dan spesifikasi teknis.</p>
                    <p>Kami menerapkan <strong>Quality Hold Points</strong>, di mana pekerjaan tidak bisa dilanjutkan ke tahap berikutnya sebelum tahap kritis (misalnya pembesian sebelum pengecoran) diinspeksi dan disetujui bersama.</p>
                  </div>
                </div>
              </FadeIn>

              <FadeIn delay={200}>
                <div id="keselamatan" className="scroll-mt-32">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="border border-border p-3 text-text-accent">
                      <Activity className="w-6 h-6 text-text" />
                    </div>
                    <h2 className="font-display text-[length:var(--step-h3)] font-semibold text-text tracking-tight">Health, Safety, and Environment (HSE)</h2>
                  </div>
                  <div className="text-lg text-text-secondary leading-relaxed space-y-6">
                    <p>Keselamatan bukan sekadar prioritas, tetapi nilai fundamental dalam setiap operasional kami.</p>
                    <p>Kami mewajibkan penggunaan Alat Pelindung Diri (APD) standar bagi seluruh pekerja dan staf di lapangan. Untuk proyek komersial dan industri, kami mematuhi sistem izin kerja (Permit to Work) sesuai dengan prosedur dan regulasi fasilitas klien secara ketat.</p>
                  </div>
                </div>
              </FadeIn>

              <FadeIn delay={250}>
                <div id="garansi" className="scroll-mt-32">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="border border-border p-3 text-text-accent">
                      <CheckCircle2 className="w-6 h-6 text-text" />
                    </div>
                    <h2 className="font-display text-[length:var(--step-h3)] font-semibold text-text tracking-tight">Kebijakan garansi dan retensi</h2>
                  </div>
                  <div className="text-lg text-text-secondary leading-relaxed space-y-6">
                    <p>Setiap penyelesaian proyek konstruksi disertai dengan Masa Pemeliharaan (Defect Liability Period) yang diatur secara transparan dalam kontrak.</p>
                    <p>Sesuai standar industri, sebagian nilai pembayaran ditahan sebagai jaminan retensi. Jaminan ini akan dicairkan hanya setelah masa pemeliharaan selesai dan seluruh cacat fisik (defect) yang timbul telah diperbaiki dengan memuaskan.</p>
                  </div>
                </div>
              </FadeIn>

            </div>
          </div>
        </SectionShell>
    </>
  );
}




