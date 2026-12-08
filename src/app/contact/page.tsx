import type { Metadata } from 'next';
import ContactPageClient from '@/components/ContactPageClient';
import { BUSINESS_INFO, SITE_URL } from '@/data/seoData';
import { getBreadcrumbJsonLd, serializeJsonLd } from '@/lib/schema';

export const metadata: Metadata = {
  title: 'Contact & RO Repair Shop Location in Aurangabad, Bihar',
  description:
    'Visit Envirotec Enterprises RO repair shop at 29, Sinha College Road, near Devkriti Resort, Ramdiha, Aurangabad, Bihar 824101 or call +91 98734 06777 (Mon–Sun, 8 AM–8 PM).',
  alternates: {
    canonical: `${SITE_URL}/contact`,
  },
  openGraph: {
    title: 'Contact Envirotec Enterprises — RO Repair Shop, Aurangabad Bihar',
    description:
      'Directions, phone (+91 98734 06777), WhatsApp, and service enquiry form for RO repair & water purifiers in Aurangabad, Bihar.',
    url: `${SITE_URL}/contact`,
    type: 'website',
  },
};

export default function ContactPage() {
  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Contact Us', path: '/contact' },
  ]);

  const contactPageJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: 'Contact Envirotec Enterprises — RO Repair Shop Aurangabad Bihar',
    url: `${SITE_URL}/contact`,
    mainEntity: {
      '@id': `${SITE_URL}/#business`,
      '@type': 'LocalBusiness',
      name: BUSINESS_INFO.name,
      telephone: BUSINESS_INFO.phoneRaw,
      email: BUSINESS_INFO.email,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(contactPageJsonLd) }}
      />
      <ContactPageClient />
    </>
  );
}
