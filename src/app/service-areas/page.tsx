import type { Metadata } from 'next';
import ServiceAreasIndexClient from '@/components/ServiceAreasIndexClient';
import { SITE_URL } from '@/data/seoData';
import { getBreadcrumbJsonLd, serializeJsonLd } from '@/lib/schema';

export const metadata: Metadata = {
  title: 'RO Service Areas in Aurangabad District, Bihar',
  description:
    'Find same-day RO repair & water purifier service near you across Aurangabad town, Sinha College Road, Ramdiha, Daudnagar, Rafiganj, Nabinagar, Obra, Goh, Deo, Barun, Madanpur, Haspura & Kutumba.',
  alternates: {
    canonical: `${SITE_URL}/service-areas`,
  },
  openGraph: {
    title: 'RO Service Areas Across Aurangabad, Bihar | Envirotec Enterprises',
    description:
      'Doorstep RO technician coverage and local water quality solutions across all major towns and blocks of Aurangabad district, Bihar.',
    url: `${SITE_URL}/service-areas`,
    type: 'website',
  },
};

export default function ServiceAreasPage() {
  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Service Areas', path: '/service-areas' },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbJsonLd) }}
      />
      <ServiceAreasIndexClient />
    </>
  );
}
