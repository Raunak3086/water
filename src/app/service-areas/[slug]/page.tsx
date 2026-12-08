import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ServiceAreaDetailClient from '@/components/ServiceAreaDetailClient';
import { SERVICE_AREAS, SITE_URL } from '@/data/seoData';
import {
  getBreadcrumbJsonLd,
  getFaqJsonLd,
  getServiceJsonLd,
  serializeJsonLd,
} from '@/lib/schema';

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return SERVICE_AREAS.map((area) => ({ slug: area.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const area = SERVICE_AREAS.find((a) => a.slug === slug);

  if (!area) {
    return {
      title: 'Service Area Not Found',
    };
  }

  const pageUrl = `${SITE_URL}/service-areas/${area.slug}`;
  const title = `RO Repair Shop & Water Purifier Service in ${area.nameEn}, Aurangabad Bihar`;

  return {
    title,
    description: `${area.descriptionEn} PIN ${area.pinCodes.join(', ')}. ${area.responseTimeEn}. Call +91 98734 06777.`,
    alternates: {
      canonical: pageUrl,
    },
    openGraph: {
      title: `${title} | Envirotec Enterprises`,
      description: area.descriptionEn,
      url: pageUrl,
      type: 'website',
    },
  };
}

export default async function ServiceAreaDetailPage({ params }: Props) {
  const { slug } = await params;
  const area = SERVICE_AREAS.find((a) => a.slug === slug);

  if (!area) {
    notFound();
  }

  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Service Areas', path: '/service-areas' },
    { name: area.nameEn, path: `/service-areas/${area.slug}` },
  ]);

  const serviceJsonLd = getServiceJsonLd({
    name: `RO Repair & Water Purifier Service in ${area.nameEn}, Aurangabad, Bihar`,
    description: area.descriptionEn,
    urlPath: `/service-areas/${area.slug}`,
    areaName: `${area.nameEn}, Aurangabad, Bihar (${area.pinCodes.join(', ')})`,
  });

  const faqJsonLd = getFaqJsonLd(area.faqEn);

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
      {area.faqEn.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqJsonLd) }}
        />
      )}
      <ServiceAreaDetailClient area={area} />
    </>
  );
}
