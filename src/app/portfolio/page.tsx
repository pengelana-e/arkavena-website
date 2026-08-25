import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionShell } from "@/components/ds/layout/SectionShell";
import { projectsData } from "@/content/projects";

export const metadata: Metadata = { title: "Rekam Jejak Proyek — ARKAVENA", description: "Daftar proyek pembangunan dan perawatan properti yang dikerjakan tim ARKAVENA sejak 2018." };

export default function PortfolioPage() {
  return <div className="bg-bg">
    <SectionShell ground="dark" rhythm="open" grid innerStyle={{ paddingTop: "calc(var(--rhythm-section-open) + 72px)" }}>
      <div className="content-editorial-grid">
        <div><span className="font-mono text-2xs tracking-meta text-text-accent">REKAM JEJAK</span><h1 className="mt-7 max-w-[var(--measure-title)] font-display text-[length:var(--step-h1)] font-semibold leading-tight tracking-tight text-text-inverse">Rekam jejak, bukan klaim.</h1></div>
        <div className="space-y-5 text-[length:var(--step-lede)] leading-normal text-text-inverse-secondary"><p>Berikut proyek yang ditangani tim ARKAVENA sejak 2018. Kami tidak mencantumkan angka hasil, nama klien, atau testimoni sebelum memperoleh verifikasi dan izin publikasi tertulis.</p><p>Dokumentasi lengkap—ruang lingkup, kondisi awal, pendekatan pengendalian, dan hasil—sedang disiapkan dan akan terbit bertahap.</p></div>
      </div>
    </SectionShell>
    <SectionShell ground="light" rhythm="open" seam>
      <div className="content-index-grid">
        {projectsData.map((project,index) => <article key={project.slug} className="flex min-h-[260px] flex-col p-7 sm:p-9"><div className="flex items-center justify-between font-mono text-3xs tracking-meta text-text-muted"><span>{String(index+1).padStart(2,"0")}</span><span>{project.year}</span></div><h2 className="mt-8 font-display text-[length:var(--step-h3)] font-medium leading-snug text-text">{project.title}</h2><p className="mt-4 flex-grow leading-relaxed text-text-secondary">{project.scope}</p><div className="mt-7 flex items-end justify-between gap-5 border-t border-border pt-5"><span className="font-mono text-3xs tracking-meta text-text-muted">{project.category}<br/>{project.location}</span></div></article>)}
      </div>
    </SectionShell>
    <SectionShell ground="dark" rhythm="open" grid width="text" innerStyle={{textAlign:"center"}}><span className="font-mono text-2xs tracking-meta text-text-accent">PROYEK BERIKUTNYA</span><h2 className="mx-auto mt-6 font-display text-[length:var(--step-h2)] font-semibold text-text-inverse">Mari diskusikan proyek Anda</h2><Link href="/assessment" className="mt-9 inline-flex min-h-[54px] items-center justify-center gap-3 rounded-sm bg-[var(--btn-primary-bg)] px-[30px] py-4 font-display text-lg font-medium text-[var(--btn-primary-fg)] no-underline">Jadwalkan diskusi <ArrowRight className="h-4 w-4"/></Link></SectionShell>
  </div>;
}
