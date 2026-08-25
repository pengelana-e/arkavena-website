import type { Metadata } from "next";
import { MarketingServiceTemplate } from "@/components/content/templates/MarketingServiceTemplate";

export const metadata: Metadata = {
  title: "Bangun Rumah Baru di Surabaya | ARKAVENA",
  description: "Layanan pembangunan rumah baru di Surabaya dengan definisi ruang lingkup yang jelas, Bill of Quantities (BOQ), dan dokumentasi yang transparan.",
};

export default function ServicePage() {
  return <MarketingServiceTemplate
    category="Residential"
    categoryHref="/residential"
    eyebrow="Bangun rumah Surabaya"
    heading="Pembangunan rumah yang terdefinisi sejak awal"
    summary="Tidak ada asumsi. Tidak ada 'nanti kita lihat'. Semua ruang lingkup, gambar, dan Bill of Quantities (BOQ) disepakati sebelum pekerjaan dimulai."
    image="/images/hero_residential_bangun_v3.jpg"
    imageAlt="Pekerjaan pembangunan rumah tinggal oleh ARKAVENA"
    scope={[
      { title: "Perencanaan & BOQ", description: "Pembuatan Bill of Quantities yang mendetail berdasarkan gambar kerja (DED).", icon: "clipboard-list" },
      { title: "Pekerjaan sipil & arsitektur", description: "Dari pondasi, struktur beton bertulang, dinding, hingga sentuhan akhir arsitektural (finishing).", icon: "building-2" },
      { title: "Mekanikal & elektrikal (MEP)", description: "Instalasi listrik, perpipaan air bersih dan kotor, serta sistem tata udara.", icon: "cable" },
    ]}
    differenceTitle="Mengapa pendekatan ARKAVENA berbeda?"
    differences={[
      { title: "Material terjamin", description: "Semua material utama harus melalui proses persetujuan (approval) sebelum dikirim ke proyek." },
      { title: "Quality hold point", description: "Setiap tahapan kritis, misalnya sebelum pengecoran, wajib diperiksa dan disetujui bersama." },
    ]}
    ctaTitle="Siap memulai proyek Anda secara profesional?"
    ctaBody="Diskusikan kebutuhan spesifik Anda bersama tim kami. Dapatkan analisis awal mengenai waktu, biaya, dan tahapan kerja secara transparan."
    ctaLabel="Mulai konsultasi proyek"
  />;
}
