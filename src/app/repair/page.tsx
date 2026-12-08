import type { Metadata } from 'next';
import RepairPageClient from '@/components/RepairPageClient';
import { SITE_URL } from '@/data/seoData';
import {
  getBreadcrumbJsonLd,
  getFaqJsonLd,
  getServiceJsonLd,
  serializeJsonLd,
} from '@/lib/schema';

export const metadata: Metadata = {
  title: 'RO Repair Shop & Water Purifier Service Center in Aurangabad, Bihar',
  description:
    'Same-day RO repair, filter & membrane replacement, booster pump fix, and RO AMC plans in Aurangabad, Bihar. Service for Kent, Aquaguard, Livpure, Pureit & all brands. Call +91 98734 06777.',
  alternates: {
    canonical: `${SITE_URL}/repair`,
  },
  openGraph: {
    title: 'RO Repair & Water Purifier Service in Aurangabad, Bihar | Envirotec Enterprises',
    description:
      'Book a same-day RO technician or visit our repair shop at Sinha College Road, Ramdiha, Aurangabad. Genuine spare parts & free TDS check.',
    url: `${SITE_URL}/repair`,
    type: 'website',
  },
};

const repairFaqs = [
  {
    q: 'Do you repair Kent, Aquaguard, Livpure & Pureit RO near me in Aurangabad?',
    a: 'Yes! Our technicians carry genuine compatible membranes, sediment/carbon inline filters, booster pumps, SMPS adapters, and solenoid valves for Kent, Aquaguard, Livpure, Pureit, Blue Star, AO Smith, and assembled RO purifiers.',
  },
  {
    q: 'Can I visit your RO repair shop directly or book a home visit?',
    a: 'Both options are available. Visit our RO repair shop at 29, Sinha College Road, near Devkriti Resort, Ramdiha, Aurangabad, Bihar 824101 (8 AM – 8 PM daily), or book a same-day doorstep technician by calling +91 98734 06777.',
  },
  {
    q: 'Do you check TDS and water quality during RO servicing?',
    a: 'Yes, free digital TDS checking of both raw and purified water is included on every repair and AMC service visit.',
  },
];

export default function RepairPage() {
  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'RO Repair & AMC', path: '/repair' },
  ]);
  const serviceJsonLd = getServiceJsonLd({
    name: 'RO & Water Purifier Repair Service in Aurangabad, Bihar',
    description:
      'Same-day RO repair, filter change, membrane replacement, and Annual Maintenance Contract (AMC) for Kent, Aquaguard, Livpure, Pureit, and custom ROs.',
    urlPath: '/repair',
  });
  const faqJsonLd = getFaqJsonLd(repairFaqs);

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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqJsonLd) }}
      />
      <RepairPageClient />
    </>
  );
}
