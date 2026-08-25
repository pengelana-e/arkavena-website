/**
 * Rekam jejak proyek ARKAVENA.
 *
 * ATURAN (CLAUDE.md #5): hanya proyek yang benar-benar dikerjakan tim Arkavena
 * dan telah dikonfirmasi owner yang boleh masuk daftar ini. Tidak boleh ada
 * angka hasil, testimoni, nama klien, atau nama kawasan/pengembang yang belum
 * diverifikasi.
 *
 * Field naratif (challenge/solution/results) sengaja DIKOSONGKAN sampai owner
 * menyediakan datanya. Halaman detail per proyek tidak dirender selama data
 * naratif belum lengkap — lihat `content/projects/*.mdx` untuk versi lengkap
 * yang sedang disiapkan di content engine (`/proyek/[slug]`).
 */

export interface Project {
  slug: string;
  title: string;
  category: string;
  location: string;
  year: string;
  scope: string;
}

export const projectsData: Project[] = [
  {
    slug: 'perumahan-karangploso-malang-2018',
    title: 'Perumahan Karangploso',
    category: 'Perumahan',
    location: 'Malang',
    year: '2018',
    scope: 'Pembangunan hunian',
  },
  {
    slug: 'rumah-tinggal-malang-kota-2019',
    title: 'Rumah Tinggal Malang Kota',
    category: 'Residensial',
    location: 'Malang',
    year: '2019',
    scope: 'Pembangunan rumah tinggal',
  },
  {
    slug: 'kos-dau-malang-2020',
    title: 'Kos Dau',
    category: 'Hunian Sewa',
    location: 'Dau, Malang',
    year: '2020',
    scope: 'Pembangunan bangunan kos',
  },
  {
    slug: 'hunian-lamongan-2022',
    title: 'Hunian Lamongan',
    category: 'Residensial',
    location: 'Lamongan',
    year: '2022',
    scope: 'Pembangunan hunian',
  },
  {
    slug: 'kos-surabaya-2023-2026',
    title: 'Portofolio Kos Multi-Lokasi Surabaya',
    category: 'Hunian Sewa',
    location: 'Surabaya',
    year: '2023–2026',
    scope: 'Pembangunan bangunan kos, beberapa titik',
  },
  {
    slug: 'kos-sidoarjo-2023-2026',
    title: 'Portofolio Kos Multi-Lokasi Sidoarjo',
    category: 'Hunian Sewa',
    location: 'Sidoarjo',
    year: '2023–2026',
    scope: 'Pembangunan bangunan kos, beberapa titik',
  },
  {
    slug: 'rumah-tinggal-solo-2024',
    title: 'Rumah Tinggal Solo',
    category: 'Residensial',
    location: 'Solo',
    year: '2024',
    scope: 'Pembangunan rumah tinggal',
  },
];
