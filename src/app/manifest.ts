import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Aurora Visible',
    short_name: 'Aurora',
    description:
      'Will you see the northern lights tonight? Honest visibility scores for the top aurora destinations.',
    start_url: '/',
    display: 'standalone',
    background_color: '#0f1426',
    theme_color: '#0f1426',
    icons: [
      { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' },
      { src: '/icons/maskable-192.png', sizes: '192x192', type: 'image/png', purpose: 'maskable' },
      { src: '/icons/maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  };
}
