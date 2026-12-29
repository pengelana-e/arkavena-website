import type { Metadata } from "next";
import { DivisionHubTemplate } from "@/components/content/templates/DivisionHubTemplate";

export const metadata: Metadata = { alternates: { canonical: "https://bangun.arkavena.com/facility-care" }, title: "Facility Care — ARKAVENA", description: "Bangunan yang terawat bukan sekadar terlihat lebih baik. Tetapi membantu bisnis tetap berjalan." };

export default function FacilityCarePage() {
  return <DivisionHubTemplate
    eyebrow="FACILITY CARE" heading="Bangunan yang terawat membantu bisnis tetap berjalan."
    summary="ARKAVENA membantu perusahaan menjaga fasilitas melalui inspeksi, tindakan preventif, pelaksanaan terarah, dan dokumentasi yang dapat ditelusuri."
    image="/images/commercial_building_v5.jpg" imageAlt="Bangunan komersial yang dikelola ARKAVENA"
    problemTitle="Kerusakan kecil menjadi mahal ketika tidak dikelola"
    problemLead={["Banyak fasilitas dirawat secara reaktif—pekerjaan baru dimulai setelah gangguan terasa.", "Tanpa jadwal, dokumentasi, dan penanggung jawab yang jelas, risiko operasional terus bertambah."]}
    problems={[
      { title: "Perawatan bersifat reaktif", description: "Perbaikan baru dilakukan ketika kerusakan sudah mengganggu aktivitas." },
      { title: "Tidak ada jadwal berkala", description: "Pemeriksaan dilakukan hanya ketika ada keluhan." },
      { title: "Dokumentasi tidak lengkap", description: "Riwayat pekerjaan sulit ditelusuri sehingga evaluasi tidak efektif." },
      { title: "Vendor berbeda-beda", description: "Koordinasi lebih sulit karena setiap pekerjaan ditangani pihak yang berbeda." },
      { title: "Gangguan operasional", description: "Kerusakan kecil berkembang menjadi downtime yang merugikan perusahaan." },
    ]}
    philosophyTitle="Facility Care bukan sekadar memperbaiki kerusakan, tetapi mencegahnya mengganggu bisnis."
    philosophyBody={["Maintenance terbaik adalah maintenance yang direncanakan.", "Inspeksi rutin, dokumentasi, dan tindakan preventif membuat keputusan lebih terukur dan biaya lebih mudah dikendalikan."]}
    servicesLead="Pengelolaan kebutuhan bangunan komersial maupun industri."
    services={[
      { title: "Preventive maintenance", description: "Perawatan berkala untuk menjaga bangunan dan fasilitas tetap optimal." },
      { title: "Corrective maintenance", description: "Penanganan kerusakan secara sistematis dengan dokumentasi yang jelas." },
      { title: "Building inspection", description: "Evaluasi kondisi untuk menemukan potensi masalah sebelum membesar." },
      { title: "Minor renovation", description: "Perbaikan dan pengembangan ruang sesuai kebutuhan operasional." },
      { title: "Facility improvement", description: "Peningkatan fungsi agar bangunan lebih efisien, aman, dan nyaman." },
    ]}
    processTitle="Setiap aktivitas memiliki sistem. Setiap sistem menghasilkan kepastian."
    process={[
      { step: "01", title: "Facility assessment", description: "Memahami kondisi eksisting bangunan." },
      { step: "02", title: "Inspection", description: "Pemeriksaan menyeluruh terhadap area tanggung jawab." },
      { step: "03", title: "Recommendation", description: "Prioritas pekerjaan disusun berdasarkan tingkat risiko." },
      { step: "04", title: "Execution", description: "Pekerjaan dilakukan sesuai jadwal yang disepakati." },
      { step: "05", title: "Documentation", description: "Seluruh aktivitas dicatat dalam laporan." },
      { step: "06", title: "Evaluation", description: "Evaluasi berkala menjaga fasilitas dalam kondisi terbaik." },
    ]}
    distinctions={["Kami membantu perusahaan mengelola fasilitas, bukan hanya memperbaiki.", "Kami membantu mencegah masalah, bukan hanya datang saat terjadi kerusakan.", "Kami memberikan sistem dokumentasi, bukan hanya mengirim teknisi.", "Keputusan perawatan dapat diambil berdasarkan data."]}
    industries={["Office Building", "Factory", "Warehouse", "Retail", "Hotel", "School", "Hospital", "Commercial Building"]}
    costChain={["Tidak ada inspeksi", "Kerusakan kecil", "Gangguan operasional", "Downtime", "Biaya darurat", "Kerugian bisnis"]}
    caseStudyTitle="Setiap bangunan memiliki tantangan yang berbeda" caseStudyBody="Kami mendokumentasikan bagaimana setiap tantangan diselesaikan sehingga dapat menjadi pembelajaran untuk pekerjaan berikutnya."
    faqs={[
      { question: "Apakah Facility Care hanya untuk perusahaan besar?", answer: "Tidak. Kami membantu berbagai skala perusahaan maupun pemilik bangunan komersial." },
      { question: "Apakah layanan bisa digunakan hanya ketika ada kerusakan?", answer: "Bisa. Namun pendekatan preventif membantu biaya perawatan lebih terkendali." },
      { question: "Apakah tersedia laporan pekerjaan?", answer: "Ya. Setiap aktivitas didokumentasikan agar riwayat pekerjaan mudah ditelusuri." },
      { question: "Apakah dapat menangani beberapa lokasi sekaligus?", answer: "Ya. Ruang lingkup dan sistem pelaporan disusun sesuai jumlah serta kebutuhan lokasi." },
    ]}
    ctaTitle="Bangunan yang terawat membantu bisnis tetap bergerak" ctaBody="Diskusikan sistem Facility Care yang lebih aman, efisien, dan terencana untuk operasional Anda." ctaLabel="Jadwalkan facility assessment"
  />;
}
