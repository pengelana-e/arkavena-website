import type { Metadata } from "next";
import { MarketingServiceTemplate } from "@/components/content/templates/MarketingServiceTemplate";

export const metadata: Metadata = {
  title: "Waterproofing & Perbaikan Atap | ARKAVENA",
  description: "Solusi kebocoran atap dan dak beton industri maupun komersial dengan garansi pekerjaan yang jelas.",
};

export default function FacilityServicePage() {
  return <MarketingServiceTemplate
    category="Facility Care"
    categoryHref="/facility-care"
    eyebrow="Waterproofing & atap"
    heading="Tuntaskan kebocoran atap secara permanen"
    summary="Kebocoran bukan sekadar air yang menetes, melainkan risiko kerusakan mesin produksi dan dokumen penting. Kami mengatasi kebocoran dari sumbernya."
    image="/images/waterproofing_pabrik_gresik_v6.jpg"
    imageAlt="Pekerjaan waterproofing atap fasilitas oleh ARKAVENA"
    scope={[
      { title: "Waterproofing dak beton", description: "Aplikasi membran bakar, polyurethane (PU), atau cementitious waterproofing tergantung kondisi paparan sinar matahari dan genangan.", icon: "droplets" },
      { title: "Perbaikan atap pabrik (metal roof)", description: "Penanganan korosi, penggantian insulasi atap (glasswool), dan perbaikan sealant talang jurai.", icon: "warehouse" },
      { title: "Injeksi beton", description: "Penanganan retak struktural pada basement atau dinding penahan tanah (retaining wall) menggunakan sistem injeksi PU.", icon: "syringe" },
    ]}
    differenceTitle="Standar & jaminan ARKAVENA"
    differences={[
      { title: "Water test wajib", description: "Semua pekerjaan waterproofing tidak akan diserahterimakan sebelum lolos uji genang air (water test) 1x24 jam." },
      { title: "Garansi tertulis", description: "Kami memberikan garansi pemeliharaan khusus waterproofing yang tercantum resmi di dalam kontrak." },
    ]}
    ctaTitle="Amankan aset bisnis Anda"
    ctaBody="Jangan biarkan kerusakan minor menghentikan operasi bisnis Anda. Jadwalkan audit kondisi gedung hari ini."
    ctaLabel="Jadwalkan audit fasilitas"
  />;
}
