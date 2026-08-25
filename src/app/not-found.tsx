import Link from "next/link";
import { ArrowLeft, MessageCircle } from "lucide-react";
import { SectionShell } from "@/components/ds/layout/SectionShell";

export default function NotFound() {
  return <div className="min-h-screen bg-[var(--bg-inverse-deep)]">
    <SectionShell ground="dark" rhythm="open" grid width="text" innerStyle={{ paddingTop: "calc(var(--rhythm-section-open) + 72px)", textAlign: "center" }}>
      <span className="font-mono text-sm tracking-meta text-text-accent">ERROR / 404</span>
      <h1 className="mx-auto mt-7 font-display text-[length:var(--step-hero)] font-semibold leading-hero tracking-hero text-text-inverse">Halaman tidak ditemukan</h1>
      <p className="mx-auto mt-7 max-w-[var(--measure-lede)] text-[length:var(--step-lede)] leading-normal text-text-inverse-secondary">Halaman yang Anda cari tidak tersedia. Kembali ke beranda atau hubungi tim kami bila membutuhkan bantuan.</p>
      <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row"><Link href="/" className="inline-flex min-h-[54px] items-center justify-center gap-3 rounded-sm bg-[var(--btn-primary-bg)] px-[30px] py-4 font-display text-lg font-medium text-[var(--btn-primary-fg)] no-underline"><ArrowLeft className="h-4 w-4"/>Kembali ke beranda</Link><Link href="/kontak" className="inline-flex min-h-[54px] items-center justify-center gap-3 rounded-sm border border-[var(--btn-inverse-border)] px-[30px] py-4 font-display text-lg font-medium text-text-inverse no-underline"><MessageCircle className="h-4 w-4"/>Hubungi kami</Link></div>
    </SectionShell>
  </div>;
}
