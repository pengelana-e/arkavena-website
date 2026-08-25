import { Metadata } from 'next';
import { SectionShell } from '@/components/ds/layout/SectionShell';
import { FadeIn } from '@/components/shared/fade-in';

export const metadata: Metadata = {
  title: 'Kebijakan Privasi — ARKAVENA',
  description: 'Kebijakan privasi ARKAVENA dalam mengelola dan melindungi data Anda.',
};

export default function KebijakanPrivasiPage() {
  return (
    <>
      <SectionShell ground="dark" rhythm="open" grid innerStyle={{ paddingTop: "calc(var(--rhythm-section-open) + 72px)" }}>
          <FadeIn>
            <div className="max-w-3xl mx-auto text-center">
              <span className="mb-8 inline-block font-mono text-2xs tracking-meta text-text-accent">
                Legal
              </span>
              <h1 className="mb-8 font-display text-[length:var(--step-h1)] font-semibold leading-tight tracking-tight text-text-inverse">
                Kebijakan Privasi
              </h1>
              <p className="font-mono text-sm text-text-inverse-secondary">Terakhir diperbarui: 23 Juli 2026</p>
            </div>
          </FadeIn>
        </SectionShell>

      <SectionShell ground="light" rhythm="open">
          <FadeIn delay={100}>
            <div className="legal-body mx-auto max-w-3xl">
              <p>Di ARKAVENA, kami menghargai privasi Anda dan berkomitmen untuk melindungi informasi pribadi yang Anda bagikan kepada kami. Kebijakan Privasi ini menjelaskan bagaimana kami mengumpulkan, menggunakan, dan menjaga data Anda saat mengunjungi situs web kami atau menggunakan layanan kami.</p>
              
              <h3>1. Informasi yang Kami Kumpulkan</h3>
              <p>Kami dapat mengumpulkan informasi pribadi seperti nama, alamat email, nomor telepon, dan detail proyek saat Anda mengisi formulir kontak, form penilaian (assessment), atau mendaftar untuk menerima pembaruan dari kami.</p>
              
              <h3>2. Penggunaan Informasi</h3>
              <p>Informasi yang kami kumpulkan digunakan secara eksklusif untuk:</p>
              <ul>
                <li>Memahami kebutuhan proyek Anda.</li>
                <li>Menghubungi Anda terkait permintaan diskusi atau penilaian proyek.</li>
                <li>Meningkatkan layanan dan pengalaman pengguna di situs web kami.</li>
              </ul>
              
              <h3>3. Perlindungan Data</h3>
              <p>Kami menerapkan standar keamanan yang wajar untuk mencegah akses, pengungkapan, atau modifikasi data pribadi Anda oleh pihak yang tidak berwenang. Data Anda disimpan di lingkungan yang aman dan hanya dapat diakses oleh personel yang berwenang.</p>
              
              <h3>4. Pembagian Informasi</h3>
              <p>Kami tidak menjual, menyewakan, atau menukar informasi pribadi Anda kepada pihak ketiga. Kami hanya dapat membagikan informasi Anda kepada mitra tepercaya yang membantu kami dalam mengoperasikan situs web atau menjalankan bisnis kami, dengan syarat mereka setuju untuk menjaga kerahasiaan informasi tersebut.</p>
              
              <h3>5. Perubahan Kebijakan</h3>
              <p>Kami dapat memperbarui Kebijakan Privasi ini dari waktu ke waktu. Setiap perubahan akan dipublikasikan di halaman ini dengan memperbarui tanggal "Terakhir diperbarui".</p>
              
              <h3>6. Hubungi Kami</h3>
              <p>Jika Anda memiliki pertanyaan mengenai Kebijakan Privasi ini, silakan hubungi kami melalui email di <strong>hello@arkavena.com</strong>.</p>
            </div>
          </FadeIn>
        </SectionShell>
    </>
  );
}

