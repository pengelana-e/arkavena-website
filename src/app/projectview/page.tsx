import type { Metadata } from "next";
import { SectionShell } from "@/components/ds/layout/SectionShell";
import { SectionIntro } from "@/components/ds/layout/SectionIntro";
import { FeatureItem } from "@/components/ds/surfaces/FeatureItem";
import { RuledGrid } from "@/components/ds/surfaces/RuledGrid";
import { ProjectViewPreview } from "@/components/home/projectview-preview";
import { ActionLink } from "@/components/content/blocks/CTA";
import { conversionSystem } from "@/config/conversion";

export const metadata: Metadata = {
  title: "ProjectView — ARKAVENA",
  alternates: { canonical: "https://bangun.arkavena.com/projectview" },
  description:
    "Tetap mengetahui perkembangan proyek tanpa harus selalu berada di lokasi. ProjectView adalah bukti transparansi kami.",
};

const monitoringRecords = [
  {
    icon: "activity",
    title: "Status proyek",
    body: "Kondisi proyek hari ini diringkas dengan bahasa yang jelas, bukan angka yang harus Anda tafsirkan sendiri.",
  },
  {
    icon: "image",
    title: "Dokumentasi lapangan",
    body: "Foto kondisi terbaru disimpan bersama tanggal dan konteks pekerjaannya.",
  },
  {
    icon: "git-merge",
    title: "Tahapan pekerjaan",
    body: "Tahap yang selesai, pekerjaan yang sedang berjalan, dan langkah berikutnya terlihat dalam satu alur.",
  },
  {
    icon: "file-text",
    title: "Catatan lapangan",
    body: "Informasi penting dari tim proyek dicatat agar tidak hilang di percakapan terpisah.",
  },
  {
    icon: "file-signature",
    title: "Persetujuan perubahan",
    body: "Dampak biaya dan waktu diperlihatkan sebelum perubahan menunggu keputusan Anda.",
  },
  {
    icon: "calendar-days",
    title: "Status termin",
    body: "Termin yang selesai, termin berikutnya, dan pemicu pembayarannya dapat diperiksa kembali.",
  },
];

export default function ProjectViewPage() {
  return (
    <div className="bg-bg">
      <SectionShell
        ground="dark"
        rhythm="open"
        grid
        innerStyle={{ paddingTop: "calc(var(--rhythm-section-open) + 72px)" }}
      >
        <div className="content-editorial-grid">
          <div>
            <span className="arka-label text-[var(--gold-400)]">PROJECTVIEW</span>
            <h1 className="mt-7 max-w-[var(--measure-title)] font-display text-[length:var(--step-h1)] font-semibold leading-tight tracking-tight text-text-inverse">
              Perkembangan proyek tetap terlihat, meski Anda tidak berada di lokasi.
            </h1>
          </div>
          <div>
            <p className="max-w-[var(--measure-lede)] text-[length:var(--step-lede)] leading-normal text-text-inverse-secondary">
              ProjectView menyatukan progres, dokumentasi, perubahan, dan keputusan proyek dalam satu rekam kerja yang dapat ditelusuri.
            </p>
            <div className="arka-cta-row mt-9 flex flex-wrap gap-4">
              <ActionLink inverse link={{ label: "Lihat simulasi laporan", href: "#preview" }} />
              <ActionLink link={conversionSystem.consultation} />
            </div>
          </div>
        </div>
        <dl className="content-hero-records mt-[var(--rhythm-block)]" aria-label="Fungsi ProjectView">
          <div><dt>Catatan</dt><dd>Progres dan kondisi lapangan</dd></div>
          <div><dt>Keputusan</dt><dd>Persetujuan perubahan</dd></div>
          <div><dt>Kontrol</dt><dd>Tahapan dan termin</dd></div>
        </dl>
      </SectionShell>

      <SectionShell id="preview" ground="light" seam rhythm="open">
        <div className="content-editorial-grid mb-[var(--rhythm-block)]">
          <SectionIntro
            eyebrow="SIMULASI LAPORAN"
            title="Satu tampilan untuk memahami kondisi proyek"
            lede="Preview ini menunjukkan cara informasi proyek disusun agar keputusan tidak bergantung pada rangkaian chat atau ingatan tim."
          />
          <p className="arka-lede">
            ProjectView adalah alat kerja dalam layanan ARKAVENA, bukan produk perangkat lunak yang dijual terpisah.
          </p>
        </div>
        <ProjectViewPreview />
      </SectionShell>

      <SectionShell ground="dark" rhythm="open" grid seam>
        <div className="content-editorial-grid mb-[var(--rhythm-block)]">
          <SectionIntro
            eyebrow="YANG DAPAT DIPANTAU"
            title="Informasi proyek yang tetap dapat diperiksa"
            lede="Setiap record menjawab pertanyaan praktis pemilik proyek: apa yang terjadi, apa yang berubah, dan keputusan apa yang dibutuhkan."
          />
        </div>
        <RuledGrid columns={3} minCell={260} padding="var(--space-8)" tone="inverse">
          {monitoringRecords.map((item) => (
            <FeatureItem
              key={item.title}
              icon={item.icon}
              title={item.title}
              body={item.body}
              tone="inverse"
              style={{}}
            />
          ))}
        </RuledGrid>
      </SectionShell>

      <SectionShell ground="light" rhythm="open" seam>
        <div className="content-editorial-grid">
          <SectionIntro
            eyebrow="TRANSPARANSI PROYEK"
            title="Visibilitas mengurangi ruang untuk asumsi"
            lede="Semakin besar investasi sebuah proyek, semakin penting bagi pemilik untuk mengetahui kondisi pekerjaan tanpa menunggu masalah muncul."
          />
          <div>
            <p className="arka-lede">
              Kepercayaan tidak dibangun dari banyaknya laporan, tetapi dari informasi yang relevan, konsisten, dan dapat ditelusuri kembali.
            </p>
            <div className="mt-9">
              <ActionLink link={conversionSystem.consultation} />
            </div>
          </div>
        </div>
      </SectionShell>
    </div>
  );
}
