import type { Metadata } from "next";
import { MarketingServiceTemplate } from "@/components/content/templates/MarketingServiceTemplate";

export const metadata: Metadata = {
  title: "Perbaikan & Maintenance Sekolah | ARKAVENA",
  description: "Layanan perawatan fasilitas pendidikan dengan penjadwalan khusus saat libur semester untuk meminimalisasi gangguan belajar mengajar.",
};

export default function FacilityServicePage() {
  return <MarketingServiceTemplate
    category="Facility Care"
    categoryHref="/facility-care"
    eyebrow="Maintenance sekolah"
    heading="Fasilitas pendidikan yang aman dan terawat"
    summary="Sekolah membutuhkan lingkungan yang aman bagi siswa. Kami mengkhususkan diri pada perbaikan fasilitas dengan memanfaatkan waktu libur semester secara optimal."
    image="/images/school_facility_v5.jpg"
    imageAlt="Fasilitas sekolah yang dirawat oleh ARKAVENA"
    scope={[
      { title: "Peremajaan fasilitas olahraga", description: "Pelapisan ulang (resurfacing) lapangan basket atau futsal dengan material anti-slip standar olahraga.", icon: "activity" },
      { title: "Perbaikan area sanitasi", description: "Renovasi toilet siswa dan guru dengan spesifikasi material yang tahan penggunaan intens (heavy-duty).", icon: "droplets" },
      { title: "Keselamatan bangunan", description: "Perbaikan railing tangga, perbaikan atap ruang kelas, dan penyempurnaan sirkulasi udara.", icon: "shield-check" },
    ]}
    differenceTitle="Standar & jaminan ARKAVENA"
    differences={[
      { title: "Zero disturbance saat kelas aktif", description: "Mobilisasi material besar dan pekerjaan berat dikunci pada jadwal liburan sekolah." },
      { title: "Material ramah anak", description: "Penggunaan cat non-toxic dan material finishing bersudut tumpul untuk area bermain." },
    ]}
    ctaTitle="Amankan aset bisnis Anda"
    ctaBody="Jangan biarkan kerusakan minor menghentikan operasi bisnis Anda. Jadwalkan audit kondisi gedung hari ini."
    ctaLabel="Jadwalkan audit fasilitas"
  />;
}
