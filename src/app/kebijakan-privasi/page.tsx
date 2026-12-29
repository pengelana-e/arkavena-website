import { Metadata } from 'next';
import { LegalPageTemplate } from '@/components/content/templates/LegalPageTemplate';

export const metadata: Metadata = {
  title: 'Kebijakan Privasi — ARKAVENA',
  description: 'Kebijakan privasi ARKAVENA dalam mengelola dan melindungi data Anda.',
  alternates: { canonical: 'https://bangun.arkavena.com/kebijakan-privasi' },
};

export default function KebijakanPrivasiPage() {
  return (
    <LegalPageTemplate
      title="Kebijakan Privasi"
      summary="Cara ARKAVENA mengumpulkan, menggunakan, dan melindungi informasi yang Anda berikan melalui situs."
      updatedAt="23 Juli 2026"
    >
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
              <p>Kami dapat memperbarui Kebijakan Privasi ini dari waktu ke waktu. Setiap perubahan akan dipublikasikan di halaman ini dengan memperbarui tanggal &quot;Terakhir diperbarui&quot;.</p>
              
              <h3>6. Hubungi Kami</h3>
              <p>Jika Anda memiliki pertanyaan mengenai Kebijakan Privasi ini, silakan hubungi kami melalui email di <strong>hello@arkavena.com</strong>.</p>
    </LegalPageTemplate>
  );
}

