import { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'ARKAVENA Construction & Facility Care',
    short_name: 'ARKAVENA',
    description: 'Jasa Kontraktor Sipil, Arsitektur, dan Perawatan Fasilitas Berpengalaman.',
    start_url: '/',
    display: 'standalone',
    background_color: '#F5F2EC',
    theme_color: '#0E1626',
    icons: [
      {
        src: '/icon-192x192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/icon-512x512.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  };
}
