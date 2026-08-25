import type { Metadata } from "next";
import { MarketingServiceTemplate } from "@/components/content/templates/MarketingServiceTemplate";

export const metadata: Metadata = {
  title: "Tambah Lantai Rumah di Surabaya | ARKAVENA",
  description: "Layanan penambahan lantai (ngedak) atau ekstensi vertikal rumah dengan perhitungan struktur yang aman dan teruji.",
};

export default function ServicePage() {
  return <MarketingServiceTemplate
    category="Residential"
    categoryHref="/residential"
    eyebrow="Tambah lantai rumah"
    heading="Ekspansi vertikal yang aman dan terukur"
    summary="Menambah lantai bukan sekadar mengecor. Ini tentang memastikan pondasi lama Anda mampu menopang beban baru tanpa risiko kegagalan struktur."
    image="/images/hero_residential_tambah_lantai_v3.jpg"
    imageAlt="Pekerjaan penambahan lantai rumah oleh ARKAVENA"
    scope={[
      { title: "Evaluasi pondasi eksisting", description: "Analisis daya dukung pondasi lama untuk menentukan metode perkuatan, termasuk suntik pondasi atau mikropil.", icon: "scan-line" },
      { title: "Pekerjaan struktur baja/beton", description: "Penyambungan kolom (stek) dan pembuatan pelat lantai, baik dak beton maupun lantai komposit.", icon: "ruler" },
      { title: "Integrasi MEP", description: "Menyambung jalur utilitas lantai bawah ke lantai baru tanpa merusak fungsi lama.", icon: "cable" },
    ]}
    differenceTitle="Mengapa pendekatan ARKAVENA berbeda?"
    differences={[
      { title: "Keselamatan struktur prioritas", description: "Kami tidak akan mengerjakan penambahan lantai jika hasil audit menunjukkan struktur lama tidak memenuhi syarat keamanan." },
      { title: "Zero disturbance plan", description: "Metode kerja dirancang agar meminimalkan gangguan, terutama jika rumah lantai bawah masih dihuni." },
    ]}
    ctaTitle="Siap memulai proyek Anda secara profesional?"
    ctaBody="Diskusikan kebutuhan spesifik Anda bersama tim kami. Dapatkan analisis awal mengenai waktu, biaya, dan tahapan kerja secara transparan."
    ctaLabel="Mulai konsultasi proyek"
  />;
}
