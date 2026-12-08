'use client';

import { MessageCircle, MapPin, PhoneCall } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { useLanguage } from '@/context/LanguageContext';
import { BUSINESS_INFO, PRODUCT_CATALOG, SERVICE_AREAS } from '@/data/seoData';

export default function ProductsPageClient() {
  const { t, language } = useLanguage();
  const isHi = language === 'hi';

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <nav aria-label="Breadcrumb" className="text-sm text-gray-500 mb-6">
          <ol className="flex items-center space-x-2">
            <li>
              <Link href="/" className="hover:text-blue-600">
                {t('navHome')}
              </Link>
            </li>
            <li>/</li>
            <li className="text-gray-900 font-semibold">{t('navProducts')}</li>
          </ol>
        </nav>

        <div className="text-center mb-14">
          <h1 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-5">
            {isHi
              ? 'औरंगाबाद में वाटर प्यूरीफायर, वाटर सॉफ्टनर एवं कमर्शियल आरओ शॉप'
              : 'RO Water Purifiers, Water Softeners & Commercial RO Plants in Aurangabad'}
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
            {t('productsHeroSub')}
          </p>
        </div>

        <div className="space-y-14">
          {PRODUCT_CATALOG.map((cat, idx) => (
            <section
              key={idx}
              id={cat.categoryEn.toLowerCase().includes('commercial') ? 'commercial' : undefined}
              className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 md:p-8"
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-8 border-b pb-4 flex items-center">
                <span className="w-3 h-3 bg-blue-600 rounded-full mr-3 inline-block"></span>
                {isHi ? cat.categoryHi : cat.categoryEn}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {cat.items.map((item, i) => {
                  const title = isHi ? item.nameHi : item.nameEn;
                  const desc = isHi ? item.descHi : item.descEn;
                  return (
                    <div
                      key={i}
                      className="flex flex-col bg-gray-50 rounded-xl overflow-hidden border border-gray-100 hover:shadow-md transition"
                    >
                      <div className="aspect-video relative bg-white border-b border-gray-100">
                        <Image
                          src={item.image}
                          alt={`${item.nameEn} available at Envirotec Enterprises Aurangabad Bihar`}
                          fill
                          sizes="(max-width: 768px) 100vw, 33vw"
                          className="object-contain p-4"
                        />
                      </div>
                      <div className="p-6 flex flex-col flex-grow justify-between">
                        <div>
                          <h3 className="font-bold text-gray-900 text-lg mb-2">
                            {title}
                          </h3>
                          <p className="text-sm text-gray-600 mb-4 leading-relaxed">
                            {desc}
                          </p>
                        </div>
                        <a
                          href={`https://wa.me/919873406777?text=Hi,%20I%20am%20interested%20in%20${encodeURIComponent(
                            item.nameEn
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center bg-green-600 text-white font-bold py-2.5 px-4 rounded-lg hover:bg-green-700 transition text-sm shadow-sm"
                        >
                          <MessageCircle className="w-4 h-4 mr-2" />
                          {t('btnEnquire')}
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          ))}
        </div>

        {/* Service Areas Quick Links */}
        <div className="mt-14 bg-white rounded-2xl border border-gray-200 p-6 md:p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-3 flex items-center">
            <MapPin className="w-5 h-5 text-blue-600 mr-2" />
            {isHi
              ? 'फ्री होम डिलीवरी और इंस्टॉलेशन क्षेत्र'
              : 'Delivery & Installation Available Across Aurangabad District'}
          </h2>
          <div className="flex flex-wrap gap-2.5 mt-4">
            {SERVICE_AREAS.map((area) => (
              <Link
                key={area.slug}
                href={`/service-areas/${area.slug}`}
                className="text-sm bg-gray-100 hover:bg-blue-50 hover:text-blue-700 text-gray-800 font-medium px-3.5 py-1.5 rounded-full border border-gray-200 transition"
              >
                {isHi ? area.nameHi : area.nameEn}
              </Link>
            ))}
          </div>
        </div>

        {/* Contact Banner */}
        <div className="mt-12 bg-blue-600 rounded-2xl p-8 md:p-12 text-center text-white shadow-xl">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">{t('ctaTitle')}</h2>
          <p className="text-blue-100 max-w-2xl mx-auto mb-8 text-lg">
            {t('ctaSub')}
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              href="/contact"
              className="bg-white text-blue-600 font-bold px-8 py-3.5 rounded-lg hover:bg-blue-50 transition shadow-md"
            >
              {t('navContact')}
            </Link>
            <a
              href={`tel:${BUSINESS_INFO.phoneRaw}`}
              className="inline-flex items-center justify-center bg-blue-700 text-white border border-blue-400 font-bold px-8 py-3.5 rounded-lg hover:bg-blue-800 transition"
            >
              <PhoneCall className="w-5 h-5 mr-2" />
              {t('btnCallNow')}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
