import type { Metadata } from "next";
import { MarketingServiceTemplate } from "@/components/content/templates/MarketingServiceTemplate";

export const metadata: Metadata = {
  title: "Renovasi Rumah Mayor di Surabaya | ARKAVENA",
  description: "Layanan renovasi rumah skala menengah hingga besar di Surabaya dengan penjadwalan ketat dan minim risiko bongkar-pasang.",
};

export default function ServicePage() {
  return <MarketingServiceTemplate
    category="Residential"
    categoryHref="/residential"
    eyebrow="Renovasi rumah Surabaya"
    heading="Renovasi besar tanpa kejutan biaya"
    summary="Renovasi sering kali dipenuhi biaya tak terduga. Kami memulai dengan audit kondisi eksisting untuk mengunci ruang lingkup pekerjaan."
    image="/images/hero_residential_renovasi_v3.jpg"
    imageAlt="Pekerjaan renovasi rumah oleh ARKAVENA"
    scope={[
      { title: "Audit struktur eksisting", description: "Pemeriksaan kelayakan struktur lama sebelum dibongkar atau disambung.", icon: "scan-line" },
      { title: "Re-layout ruangan", description: "Perubahan tata letak dinding, pemindahan jalur pipa, dan modifikasi ruang.", icon: "panels-top-left" },
      { title: "Pembaruan fasad & atap", description: "Desain ulang wajah bangunan dan perbaikan atau penggantian sistem atap secara menyeluruh.", icon: "home" },
    ]}
    differenceTitle="Mengapa pendekatan ARKAVENA berbeda?"
    differences={[
      { title: "Proteksi area", description: "Area yang tidak direnovasi dilindungi secara maksimal dari debu dan serpihan (debris)." },
      { title: "ScopeLock agreement", description: "Perubahan pekerjaan di tengah jalan hanya dieksekusi jika disetujui tertulis beserta biayanya." },
    ]}
    ctaTitle="Siap memulai proyek Anda secara profesional?"
    ctaBody="Diskusikan kebutuhan spesifik Anda bersama tim kami. Dapatkan analisis awal mengenai waktu, biaya, dan tahapan kerja secara transparan."
    ctaLabel="Mulai konsultasi proyek"
  />;
}
