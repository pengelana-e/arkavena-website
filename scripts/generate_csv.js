const fs = require('fs');
const path = require('path');

const contentDir = path.join(process.cwd(), 'content');
const rows = [];
let idCounter = 1;

function getTitleFromMdx(filePath) {
  try {
    const text = fs.readFileSync(filePath, 'utf-8');
    const titleMatch = text.match(/title:\s*["']?([^"'\r\n]+)["']?/);
    if (titleMatch) return titleMatch[1].trim();
  } catch (e) {}
  return path.basename(filePath, '.mdx');
}

function getHeroImageFromMdx(filePath) {
  try {
    const text = fs.readFileSync(filePath, 'utf-8');
    const imgMatch = text.match(/image:\s*["']?([^"'\r\n]+)["']?/);
    if (imgMatch) return imgMatch[1].trim();
  } catch (e) {}
  return '';
}

// 1. Static & Main Pages
const staticPages = [
  { type: 'Halaman Utama', title: 'Beranda / Homepage', url: '/' },
  { type: 'Halaman Utama', title: 'Tentang Arkavena', url: '/tentang' },
  { type: 'Halaman Utama', title: 'Layanan (Index)', url: '/layanan' },
  { type: 'Halaman Utama', title: 'Sektor (Index)', url: '/sektor' },
  { type: 'Halaman Utama', title: 'Wilayah (Index)', url: '/wilayah' },
  { type: 'Halaman Utama', title: 'Proyek / Portofolio (Index)', url: '/proyek' },
  { type: 'Halaman Utama', title: 'Pusat Panduan (Index)', url: '/panduan' },
  { type: 'Halaman Utama', title: 'Konsultasi Proyek', url: '/konsultasi-proyek' },
  { type: 'Halaman Utama', title: 'Cara Kerja', url: '/cara-kerja' },
  { type: 'Halaman Utama', title: 'Kontak', url: '/kontak' },
  { type: 'Halaman Utama', title: 'Mengapa Arkavena', url: '/mengapa-arkavena' },
  { type: 'Halaman Utama', title: 'FAQ', url: '/faq' },
  { type: 'Halaman Utama', title: 'Trust Center', url: '/trust-center' },
  { type: 'Facility Care', title: 'Facility Care (Hub)', url: '/facility-care' },
  { type: 'Facility Care', title: 'Maintenance Gedung', url: '/facility-care/maintenance-gedung' },
  { type: 'Facility Care', title: 'Maintenance Sekolah', url: '/facility-care/maintenance-sekolah' },
  { type: 'Facility Care', title: 'Minor Works Industri', url: '/facility-care/minor-works-industri' },
  { type: 'Facility Care', title: 'Waterproofing & Atap', url: '/facility-care/waterproofing-dan-atap' },
  { type: 'Residential', title: 'Residential Services (Hub)', url: '/residential' },
  { type: 'Residential', title: 'Bangun Rumah Surabaya', url: '/residential/bangun-rumah-surabaya' },
  { type: 'Residential', title: 'Renovasi Rumah Surabaya', url: '/residential/renovasi-rumah-surabaya' },
  { type: 'Residential', title: 'Tambah Lantai Rumah', url: '/residential/tambah-lantai-rumah' },
];

for (const p of staticPages) {
  rows.push({
    id: idCounter++,
    type: p.type,
    title: p.title,
    url: p.url,
    currentImage: '',
    newImage: '',
    galleryImages: '',
    notes: ''
  });
}

// 2. MDX Folders mapping
const folders = [
  { dir: 'landing', type: 'Landing Page (Ads)', prefix: '/lp/' },
  { dir: 'services', type: 'Layanan', prefix: '/layanan/' },
  { dir: 'sectors', type: 'Sektor / Industri', prefix: '/sektor/' },
  { dir: 'locations', type: 'Wilayah Operasional', prefix: '/wilayah/' },
  { dir: 'projects', type: 'Studi Proyek', prefix: '/proyek/' },
  { dir: 'guides', type: 'Panduan & Artikel', prefix: '/panduan/' },
];

for (const f of folders) {
  const fullDirPath = path.join(contentDir, f.dir);
  if (fs.existsSync(fullDirPath)) {
    const files = fs.readdirSync(fullDirPath).filter(file => file.endsWith('.mdx') && !file.startsWith('contoh-'));
    for (const file of files) {
      const slug = file.replace('.mdx', '');
      const filePath = path.join(fullDirPath, file);
      const title = getTitleFromMdx(filePath);
      const currentImage = getHeroImageFromMdx(filePath);
      rows.push({
        id: idCounter++,
        type: f.type,
        title: title,
        url: f.prefix + slug,
        currentImage: currentImage,
        newImage: '',
        galleryImages: '',
        notes: ''
      });
    }
  }
}

// Build CSV
const escapeCsv = (str) => '"' + String(str || '').replace(/"/g, '""') + '"';

let csvContent = '\uFEFF'; // UTF-8 BOM for Excel compatibility
csvContent += ['No', 'Tipe Halaman', 'Judul Halaman', 'Link / URL Halaman', 'Gambar Pilihan Baru (Nama File / Link Drive)', 'Gambar Pendukung / Galeri (Opsional)', 'Catatan Tambahan', 'Gambar Utama Saat Ini'].map(escapeCsv).join(',') + '\n';

for (const r of rows) {
  csvContent += [r.id, r.type, r.title, r.url, r.newImage, r.galleryImages, r.notes, r.currentImage].map(escapeCsv).join(',') + '\n';
}

const outputPath = path.join(process.cwd(), 'daftar_halaman_arkavena.csv');
fs.writeFileSync(outputPath, csvContent, 'utf-8');
console.log('Successfully generated ' + outputPath + ' with ' + rows.length + ' pages!');
