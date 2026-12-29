import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Check, CheckCircle2 } from "lucide-react";
import { SectionShell } from "@/components/ds/layout/SectionShell";

export const metadata: Metadata = { alternates: { canonical: "https://bangun.arkavena.com/terima-kasih" }, title: "Terima Kasih | ARKAVENA", description: "Terima kasih telah menghubungi ARKAVENA Construction & Facility Care. Tim kami akan segera meninjau data Anda.", robots: { index: false, follow: true } };

export default function TerimaKasihPage() {
  return <div className="min-h-screen bg-[var(--bg-inverse-deep)]">
    <SectionShell ground="dark" rhythm="open" grid width="text" innerStyle={{ paddingTop: "calc(var(--rhythm-section-open) + 72px)", textAlign: "center" }}>
      <CheckCircle2 className="mx-auto h-14 w-14 text-text-accent" strokeWidth={1.25}/>
      <span className="mt-7 block font-mono text-2xs tracking-meta text-text-accent">PENGAJUAN DITERIMA</span>
      <h1 className="mx-auto mt-6 font-display text-[length:var(--step-h1)] font-semibold text-text-inverse">Terima kasih. Tim kami akan meninjau proyek Anda.</h1>
      <p className="mx-auto mt-7 max-w-[var(--measure-lede)] text-[length:var(--step-lede)] leading-normal text-text-inverse-secondary">Kami akan menghubungi Anda dalam 1–2 hari kerja untuk menentukan langkah selanjutnya.</p>
      <div className="mx-auto mt-10 max-w-[var(--measure-body)] border-y border-border-inverse text-left">
        {["Menjadwalkan survei lokasi jika diperlukan", "Mendiskusikan detail teknis dan material", "Menyusun Bill of Quantities awal (BOQ)"].map((item) => <div key={item} className="flex gap-4 border-b border-border-inverse py-5 last:border-b-0"><Check className="mt-1 h-4 w-4 flex-none text-text-accent"/><span className="text-text-inverse-secondary">{item}</span></div>)}
      </div>
      <Link href="/" className="mt-10 inline-flex items-center gap-3 rounded-sm border border-[var(--btn-inverse-border)] px-6 py-3 font-medium text-text-inverse no-underline"><ArrowLeft className="h-4 w-4"/>Kembali ke halaman utama</Link>
    </SectionShell>
  </div>;
}
