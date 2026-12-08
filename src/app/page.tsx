import type { Metadata } from 'next';
import HomePageClient from '@/components/HomePageClient';
import { HOME_FAQS_EN, SITE_URL } from '@/data/seoData';
import { getFaqJsonLd, serializeJsonLd } from '@/lib/schema';

export const metadata: Metadata = {
  title:
    'RO Repair Shop & Water Purifier Service in Aurangabad, Bihar | Envirotec Enterprises',
  description:
    'Looking for RO service or an RO repair shop near me in Aurangabad, Bihar? Visit Envirotec Enterprises on Sinha College Road, Ramdiha or book a same-day technician for Kent, Aquaguard, Livpure, Pureit, water softeners & commercial RO plants. Call +91 98734 06777.',
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    title:
      'RO Repair Shop & Water Purifier Service in Aurangabad, Bihar | Envirotec Enterprises',
    description:
      'Same-day RO repair, filter & membrane replacement, AMC, water softeners & commercial RO plants in Aurangabad, Bihar. Walk-in shop at Sinha College Road, Ramdiha.',
    url: SITE_URL,
    type: 'website',
  },
};

export default function HomePage() {
  const faqJsonLd = getFaqJsonLd(HOME_FAQS_EN);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqJsonLd) }}
      />
      <HomePageClient />
    </>
  );
}
