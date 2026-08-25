import type { Metadata } from "next";
import { MarketingServiceTemplate } from "@/components/content/templates/MarketingServiceTemplate";

export const metadata: Metadata = {
  title: "Minor Works & Perbaikan Fasilitas Industri | ARKAVENA",
  description: "Layanan pekerjaan sipil minor untuk kawasan industri dan pabrik dengan kepatuhan tinggi terhadap standar K3/HSE.",
};

export default function FacilityServicePage() {
  return <MarketingServiceTemplate
    category="Facility Care"
    categoryHref="/facility-care"
    eyebrow="Minor works industri"
    heading="Pekerjaan sipil industri yang mematuhi HSE"
    summary="Kami mengerti bahwa di kawasan industri, standar keselamatan (Safety) sama pentingnya dengan hasil konstruksi itu sendiri. Tim kami tersertifikasi dan terbiasa dengan regulasi pabrik."
    image="/images/hero_facility_industri_v4.jpg"
    imageAlt="Pekerjaan fasilitas industri oleh ARKAVENA"
    scope={[
      { title: "Pembuatan pondasi mesin", description: "Pengecoran pondasi beton bertulang (reinforced concrete) dengan spesifikasi mutu tinggi untuk menahan getaran mesin industri.", icon: "box" },
      { title: "Perbaikan lantai gudang", description: "Aplikasi epoxy lantai industri yang tahan terhadap bahan kimia dan beban forklift (heavy traffic).", icon: "layers" },
      { title: "Konstruksi fasilitas pendukung", description: "Pembuatan pos satpam, ruang genset, perbaikan saluran drainase pabrik, dan dinding pembatas.", icon: "warehouse" },
    ]}
    differenceTitle="Standar & jaminan ARKAVENA"
    differences={[
      { title: "Prosedur K3 lengkap", description: "Seluruh pekerja dilengkapi APD standar, dan pekerjaan selalu didahului dengan Job Safety Analysis (JSA)." },
      { title: "Sertifikasi alat & pekerja", description: "Operator alat berat dan perancah (scaffolding) memiliki SIO (Surat Izin Operator) yang valid." },
    ]}
    ctaTitle="Amankan aset bisnis Anda"
    ctaBody="Jangan biarkan kerusakan minor menghentikan operasi bisnis Anda. Jadwalkan audit kondisi gedung hari ini."
    ctaLabel="Jadwalkan audit fasilitas"
  />;
}
