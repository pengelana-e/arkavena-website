import type { Metadata } from "next";
import { MarketingServiceTemplate } from "@/components/content/templates/MarketingServiceTemplate";

export const metadata: Metadata = {
  title: "Perawatan & Pemeliharaan Gedung | ARKAVENA",
  description: "Layanan maintenance gedung komersial untuk menjaga operasional berjalan lancar dengan sistem work order yang terdokumentasi.",
};

export default function FacilityServicePage() {
  return <MarketingServiceTemplate
    category="Facility Care"
    categoryHref="/facility-care"
    eyebrow="Maintenance gedung"
    heading="Pemeliharaan gedung komersial yang terukur"
    summary="Perawatan bangunan tidak seharusnya reaktif. Kami menyediakan layanan terencana untuk menjaga nilai aset dan kenyamanan tenant Anda tanpa mengganggu operasional harian."
    image="/images/commercial_building_v5.jpg"
    imageAlt="Gedung komersial yang dikelola melalui layanan Facility Care ARKAVENA"
    scope={[
      { title: "Pengecekan fasad & eksterior", description: "Inspeksi sealant kaca, pembersihan fasad (gondola/rope access), dan pengecatan ulang.", icon: "building-2" },
      { title: "Pekerjaan MEP skala menengah", description: "Perawatan instalasi air, perbaikan panel listrik minor, dan tata letak pencahayaan.", icon: "cable" },
      { title: "Perawatan interior", description: "Pengecatan ruangan, perbaikan plafon bocor, dan perawatan lantai lobi.", icon: "paintbrush" },
    ]}
    differenceTitle="Standar & jaminan ARKAVENA"
    differences={[
      { title: "Work order digital", description: "Status pekerjaan bisa dipantau langsung, menghindari miskomunikasi atau pekerjaan yang terlupakan." },
      { title: "Sistem penjadwalan cerdas", description: "Pekerjaan yang menimbulkan kebisingan atau debu dijadwalkan di luar jam operasional tenant." },
    ]}
    ctaTitle="Amankan aset bisnis Anda"
    ctaBody="Jangan biarkan kerusakan minor menghentikan operasi bisnis Anda. Jadwalkan audit kondisi gedung hari ini."
    ctaLabel="Jadwalkan audit fasilitas"
  />;
}
