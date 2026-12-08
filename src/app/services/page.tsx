import type { Metadata } from 'next';
import ServicesPageClient from '@/components/ServicesPageClient';
import { SITE_URL } from '@/data/seoData';
import {
  getBreadcrumbJsonLd,
  getServiceJsonLd,
  serializeJsonLd,
} from '@/lib/schema';

export const metadata: Metadata = {
  title:
    'All-Brand RO Services, Filter Change & Installation in Aurangabad, Bihar',
  description:
    'Complete RO water purifier services in Aurangabad, Bihar: Kent, Aquaguard, Livpure, Pureit & Blue Star repair, filter & membrane change, RO shifting, AMC, water softeners & commercial RO plants.',
  alternates: {
    canonical: `${SITE_URL}/services`,
  },
  openGraph: {
    title: 'RO Services & Brands Repaired in Aurangabad, Bihar | Envirotec Enterprises',
    description:
      '4-step transparent RO service, genuine spare parts, digital TDS check, and doorstep technician across Aurangabad district.',
    url: `${SITE_URL}/services`,
    type: 'website',
  },
};

export default function ServicesPage() {
  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
  ]);

  const serviceJsonLd = getServiceJsonLd({
    name: 'All-Brand RO Water Purifier Service, Installation & Softener Solutions',
    description:
      'Doorstep RO servicing, filter kit & membrane replacement, installation/uninstallation, AMC, and water softeners across Aurangabad, Bihar.',
    urlPath: '/services',
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(serviceJsonLd) }}
      />
      <ServicesPageClient />
    </>
  );
}
