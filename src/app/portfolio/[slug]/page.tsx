import { permanentRedirect } from 'next/navigation';

/**
 * Halaman detail studi kasus lama dinonaktifkan.
 *
 * Empat studi kasus sebelumnya (rumah-tinggal-citraland, gedung-perkantoran-surabaya,
 * fasilitas-sekolah-sidoarjo, waterproofing-pabrik-gresik) adalah materi peragaan
 * dari versi situs terdahulu, bukan proyek terverifikasi — dihapus atas keputusan
 * owner (6 Agustus 2026) agar tidak ada klaim yang tidak dapat dipertanggungjawabkan.
 *
 * Dokumentasi proyek nyata sedang disiapkan di content engine (`/proyek/[slug]`).
 * Sampai halaman itu terbit, semua URL detail lama diarahkan permanen ke daftar
 * rekam jejak.
 */
export default function LegacyProjectDetailPage() {
  permanentRedirect('/portfolio');
}
