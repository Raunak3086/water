import type { Metadata } from 'next';
import ProductsPageClient from '@/components/ProductsPageClient';
import { SITE_URL } from '@/data/seoData';
import {
  getBreadcrumbJsonLd,
  getProductsListJsonLd,
  serializeJsonLd,
} from '@/lib/schema';

export const metadata: Metadata = {
  title: 'RO Water Purifiers, Water Softeners & Commercial RO Shop in Aurangabad, Bihar',
  description:
    'Buy Alkaline RO water purifiers, under-sink RO, hot & cold RO dispensers, bathroom & whole-home water softeners, water coolers & commercial RO plants in Aurangabad, Bihar. Visit Sinha College Road shop or call +91 98734 06777.',
  alternates: {
    canonical: `${SITE_URL}/products`,
  },
  openGraph: {
    title: 'RO Water Purifiers & Water Softeners in Aurangabad, Bihar | Envirotec Enterprises',
    description:
      'Explore home RO purifiers, borewell water softeners, commercial RO plants (25–10,000 LPH) & ETP/STP systems in Aurangabad, Bihar.',
    url: `${SITE_URL}/products`,
    type: 'website',
  },
};

export default function ProductsPage() {
  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Products', path: '/products' },
  ]);
  const productsJsonLd = getProductsListJsonLd();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(productsJsonLd) }}
      />
      <ProductsPageClient />
    </>
  );
}
