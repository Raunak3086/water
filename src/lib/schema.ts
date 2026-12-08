import { BUSINESS_INFO, SITE_URL, SERVICE_AREAS, PRODUCT_CATALOG } from '@/data/seoData';

export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

export function getLocalBusinessJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': ['LocalBusiness', 'HomeAndConstructionBusiness'],
    '@id': `${SITE_URL}/#business`,
    name: BUSINESS_INFO.name,
    legalName: BUSINESS_INFO.legalName,
    description:
      'RO Repair Shop, Water Purifier Service Center, Water Softener Dealer & Commercial RO Plant provider in Aurangabad, Bihar. Same-day doorstep technician for Kent, Aquaguard, Livpure, Pureit, Blue Star & all RO brands.',
    image: [
      `${SITE_URL}/logo.png`,
      `${SITE_URL}/ro-purifier.jpeg`,
      `${SITE_URL}/commercial-ro-plants.jpeg`,
    ],
    url: SITE_URL,
    telephone: BUSINESS_INFO.phoneRaw,
    email: BUSINESS_INFO.email,
    priceRange: '₹₹',
    foundingDate: BUSINESS_INFO.foundedYear,
    hasMap: BUSINESS_INFO.googleMapsUrl,
    currenciesAccepted: 'INR',
    paymentAccepted: 'Cash, UPI, Bank Transfer',
    address: {
      '@type': 'PostalAddress',
      streetAddress: BUSINESS_INFO.streetAddress,
      addressLocality: BUSINESS_INFO.locality,
      addressRegion: BUSINESS_INFO.region,
      postalCode: BUSINESS_INFO.postalCode,
      addressCountry: BUSINESS_INFO.country,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: BUSINESS_INFO.geo.latitude,
      longitude: BUSINESS_INFO.geo.longitude,
    },
    areaServed: SERVICE_AREAS.map((area) => ({
      '@type': 'AdministrativeArea',
      name: `${area.nameEn}, Aurangabad, Bihar`,
    })),
    serviceArea: {
      '@type': 'GeoCircle',
      geoMidpoint: {
        '@type': 'GeoCoordinates',
        latitude: BUSINESS_INFO.geo.latitude,
        longitude: BUSINESS_INFO.geo.longitude,
      },
      geoRadius: 50000,
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
          'Sunday',
        ],
        opens: '08:00',
        closes: '20:00',
      },
    ],
    knowsAbout: [
      'RO Water Purifier Repair',
      'RO Service Center Aurangabad Bihar',
      'Kent RO Repair',
      'Aquaguard RO Service',
      'Livpure RO Repair',
      'Water Softener Installation',
      'Commercial RO Plant',
      'Industrial RO Plant',
      'ETP STP DM Plant',
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'RO Repair, Water Purifier & Water Treatment Services',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Same-Day RO & Water Purifier Repair Service',
            areaServed: 'Aurangabad, Bihar',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'RO Filter & Membrane Replacement',
            areaServed: 'Aurangabad, Bihar',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'RO Annual Maintenance Contract (AMC)',
            areaServed: 'Aurangabad, Bihar',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Water Softener Sales & Installation',
            areaServed: 'Aurangabad, Bihar',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Commercial & Industrial RO Plants',
            areaServed: 'Aurangabad, Bihar',
          },
        },
      ],
    },
  };
}

export function getWebSiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: SITE_URL,
    name: BUSINESS_INFO.name,
    description: BUSINESS_INFO.taglineEn,
    inLanguage: ['en-IN', 'hi-IN'],
    publisher: {
      '@id': `${SITE_URL}/#business`,
    },
  };
}

export function getBreadcrumbJsonLd(
  items: { name: string; path: string }[]
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.path === '/' ? SITE_URL : `${SITE_URL}${item.path}`,
    })),
  };
}

export function getFaqJsonLd(faqs: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.a,
      },
    })),
  };
}

export function getServiceJsonLd(opts: {
  name: string;
  description: string;
  urlPath: string;
  areaName?: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: opts.name,
    description: opts.description,
    url: `${SITE_URL}${opts.urlPath}`,
    serviceType: 'RO Water Purifier Repair, Installation & Water Treatment',
    provider: {
      '@id': `${SITE_URL}/#business`,
    },
    areaServed: {
      '@type': 'Place',
      name: opts.areaName || 'Aurangabad, Bihar, India',
    },
  };
}

export function getProductsListJsonLd() {
  const allItems = PRODUCT_CATALOG.flatMap((cat) =>
    cat.items.map((item) => ({
      category: cat.categoryEn,
      ...item,
    }))
  );

  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'RO Water Purifiers, Water Softeners & Commercial RO Plants in Aurangabad, Bihar',
    url: `${SITE_URL}/products`,
    about: {
      '@id': `${SITE_URL}/#business`,
    },
    mainEntity: {
      '@type': 'OfferCatalog',
      name: 'Envirotec Enterprises Water Purification & Softener Catalog',
      numberOfItems: allItems.length,
      itemListElement: allItems.map((item) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: `${item.nameEn} — Supply & Installation`,
          description: item.descEn,
          serviceType: item.category,
          image: `${SITE_URL}${item.image}`,
          provider: {
            '@id': `${SITE_URL}/#business`,
          },
          areaServed: {
            '@type': 'Place',
            name: 'Aurangabad, Bihar, India',
          },
        },
      })),
    },
  };
}
