import type { Metadata } from "next";
import { Suspense } from "react";
import { ArrowDown, Check } from "lucide-react";
import { SectionShell } from "@/components/ds/layout/SectionShell";
import AssessmentForm from "@/components/assessment/AssessmentForm";
import { AssessmentLoadingFallback } from "@/components/assessment/AssessmentLoadingFallback";

export const metadata: Metadata = { alternates: { canonical: "https://bangun.arkavena.com/assessment" }, title: "Project Assessment — ARKAVENA", description: "Sebelum memulai proyek, pastikan proyek Anda sudah siap. Evaluasi kesiapan proyek Anda bersama ARKAVENA." };

const outcomes = ["Gambaran kesiapan proyek", "Area yang perlu dipersiapkan", "Potensi risiko", "Rekomendasi langkah berikutnya", "Kesempatan berdiskusi bersama tim ARKAVENA"];
const scope = ["Apakah lahan sudah siap?", "Apakah desain sudah tersedia?", "Apakah anggaran sudah ditentukan?", "Apakah target waktu sudah jelas?", "Apa tantangan terbesar proyek Anda?"];

export default function AssessmentPage() {
  return <div className="bg-bg">
    <SectionShell ground="dark" rhythm="open" grid innerStyle={{ paddingTop: "calc(var(--rhythm-section-open) + 72px)" }}>
      <div className="content-editorial-grid">
        <div>
          <span className="font-mono text-2xs tracking-meta text-text-accent">PROJECT READINESS ASSESSMENT</span>
          <h1 className="mt-7 max-w-[var(--measure-title)] font-display text-[length:var(--step-h1)] font-semibold leading-tight tracking-tight text-text-inverse">Sebelum memulai proyek, pastikan proyek Anda sudah siap.</h1>
        </div>
        <div>
          <p className="max-w-[var(--measure-lede)] text-[length:var(--step-lede)] leading-normal text-text-inverse-secondary">Banyak proyek mengalami kendala bukan karena pelaksanaannya, tetapi karena persiapannya. Assessment ini membantu melihat kondisi saat ini dan apa yang masih perlu disiapkan.</p>
          <div className="mt-9 content-ruled-list border-border-inverse">{outcomes.map((item) => <div key={item} className="flex gap-4 border-border-inverse py-4 text-text-inverse-secondary"><Check className="mt-1 h-4 w-4 flex-none text-text-accent"/><span>{item}</span></div>)}</div>
        </div>
      </div>
    </SectionShell>
    <SectionShell ground="light" rhythm="open" seam>
      <div className="content-editorial-grid items-start">
        <aside className="content-rail">
          <span className="font-mono text-2xs tracking-meta text-text-accent">ASSESSMENT MENCAKUP</span>
          <ol className="mt-7 content-ruled-list">{scope.map((item,index) => <li key={item} className="py-4"><span className="font-medium text-text">{item}</span>{index < scope.length-1 && <ArrowDown className="mt-4 h-4 w-4 text-text-muted"/>}</li>)}</ol>
        </aside>
        <div>
          <h2 className="mb-3 font-display text-[length:var(--step-h2)] font-semibold text-text">Ceritakan proyek Anda</h2>
          <p className="mb-8 text-text-secondary">Semakin lengkap informasinya, semakin baik kami memahami kebutuhan proyek Anda.</p>
          <Suspense fallback={<AssessmentLoadingFallback/>}><AssessmentForm/></Suspense>
        </div>
      </div>
    </SectionShell>
  </div>;
}
