import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Crack The Campus', short_name: 'CTC', description: 'Placement prep, proctored mock tests and the CTC Score for engineering students in India.',
    start_url: '/', display: 'standalone', background_color: '#F7F5FE', theme_color: '#F7F5FE',
    icons: [{ src: '/ctc-icon.png', sizes: '512x512', type: 'image/png' }],
  };
}
