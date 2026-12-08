import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Envirotec Enterprises — RO Repair & Water Purifier Service Aurangabad',
    short_name: 'Envirotec RO',
    description:
      'RO repair shop, water purifier service center, water softeners & commercial RO plants in Aurangabad, Bihar.',
    start_url: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#2563eb',
    icons: [
      {
        src: '/favicon.ico',
        sizes: 'any',
        type: 'image/x-icon',
      },
      {
        src: '/logo.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  };
}
