import type { Metadata } from "next";
import { DivisionHubTemplate } from "@/components/content/templates/DivisionHubTemplate";

export const metadata: Metadata = { alternates: { canonical: "https://bangun.arkavena.com/residential" }, title: "Layanan Residential — ARKAVENA", description: "Kami tidak hanya membangun rumah. Kami mengelola seluruh perjalanannya agar proyek tetap dalam kendali." };

export default function ResidentialPage() {
  return <DivisionHubTemplate
    eyebrow="RESIDENTIAL CONSTRUCTION" heading="Rumah yang baik lahir dari proses yang dikelola dengan benar."
    summary="ARKAVENA membantu mengelola pembangunan maupun renovasi rumah melalui sistem kerja yang transparan, terstruktur, dan terdokumentasi—agar setiap keputusan dapat diambil dengan lebih tenang."
    image="/images/hero_residential_v3.jpg" imageAlt="Proyek pembangunan rumah ARKAVENA"
    problemTitle="Membangun rumah seharusnya tidak menjadi sumber stres"
    problemLead={["Banyak pemilik rumah memulai proyek dengan penuh semangat.", "Di tengah perjalanan, perubahan biaya, komunikasi yang tidak jelas, keterlambatan, dan mutu sering muncul ketika proyek tidak memiliki sistem pengendalian yang jelas."]}
    problems={[
      { title: "Anggaran terus bertambah", description: "Perubahan kecil yang tidak terdokumentasi sering berkembang menjadi biaya tambahan yang tidak direncanakan." },
      { title: "Sulit memantau progres", description: "Tidak semua pemilik rumah memiliki waktu untuk datang ke lokasi setiap hari." },
      { title: "Komunikasi tidak terarah", description: "Informasi berpindah melalui banyak orang sehingga mudah terjadi salah persepsi." },
      { title: "Hasil tidak sesuai harapan", description: "Tanpa standar pemeriksaan yang jelas, kualitas akhir bergantung pada masing-masing pekerja." },
    ]}
    philosophyTitle="Kami tidak hanya membangun rumah. Kami mengelola seluruh perjalanannya."
    philosophyBody={["Setiap proyek rumah memiliki kebutuhan yang berbeda.", "Namun seluruhnya mengikuti prinsip yang sama: setiap keputusan harus jelas, setiap perubahan harus terdokumentasi, dan setiap progres harus dapat dipantau."]}
    servicesLead="Kebutuhan pembangunan dan pengembangan rumah, dikelola sebagai satu sistem."
    services={[
      { title: "Bangun rumah baru", description: "Pendampingan pembangunan rumah dari tahap persiapan hingga serah terima." },
      { title: "Renovasi rumah", description: "Mengembangkan rumah yang sudah ada agar lebih nyaman, fungsional, dan sesuai kebutuhan baru." },
      { title: "Tambah lantai", description: "Penambahan ruang dengan memperhatikan struktur bangunan yang sudah ada." },
      { title: "Interior fit-out", description: "Penyelesaian interior untuk meningkatkan fungsi maupun kenyamanan ruang." },
    ]}
    processTitle="Tujuh tahap yang membuat keputusan tetap terlihat"
    process={[
      { step: "01", title: "Diskusi awal", description: "Memahami kebutuhan keluarga serta tujuan pembangunan." },
      { step: "02", title: "Survei lokasi", description: "Pemeriksaan kondisi lahan atau bangunan." },
      { step: "03", title: "Perencanaan", description: "Penyusunan ruang lingkup, estimasi, dan jadwal." },
      { step: "04", title: "Kesepakatan", description: "Seluruh pekerjaan disetujui sebelum dimulai." },
      { step: "05", title: "Pelaksanaan", description: "Pengerjaan mengikuti tahapan yang telah direncanakan." },
      { step: "06", title: "Monitoring", description: "Laporan perkembangan diberikan secara berkala." },
      { step: "07", title: "Serah terima", description: "Pemeriksaan bersama memastikan hasil sesuai kesepakatan." },
    ]}
    distinctions={["Anda mengetahui perkembangan proyek secara berkala.", "Perubahan pekerjaan memiliki dokumentasi.", "Komunikasi berjalan melalui sistem yang jelas.", "Proses mudah dipahami tanpa latar belakang teknik.", "Keputusan diambil berdasarkan informasi yang lengkap."]}
    caseStudyTitle="Setiap rumah memiliki ceritanya sendiri" caseStudyBody="Pengalaman membangun rumah tidak hanya dinilai dari hasil akhirnya, tetapi juga dari bagaimana proses tersebut dijalankan."
    faqs={[
      { question: "Berapa lama proses pembangunan rumah?", answer: "Durasi bergantung pada luas, kompleksitas, dan ruang lingkup. Jadwal dijelaskan sebelum proyek dimulai." },
      { question: "Apakah saya harus memiliki desain terlebih dahulu?", answer: "Tidak. Kami dapat mengevaluasi kebutuhan Anda sebelum menentukan langkah berikutnya." },
      { question: "Apakah saya harus sering datang ke lokasi?", answer: "Tidak selalu. Sistem pelaporan berkala membantu Anda mengetahui perkembangan proyek." },
      { question: "Bagaimana jika terjadi perubahan selama pembangunan?", answer: "Perubahan dibahas, didokumentasikan, dan disetujui sebelum dilaksanakan." },
    ]}
    ctaTitle="Rumah yang nyaman dimulai dari proses yang tepat" ctaBody="Mulai dengan diskusi untuk memahami langkah terbaik sebelum pembangunan dimulai." ctaLabel="Diskusikan rencana rumah"
  />;
}
