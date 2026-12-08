'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useLanguage } from '@/context/LanguageContext';
import { BUSINESS_INFO, SERVICE_AREAS } from '@/data/seoData';

export default function Footer() {
  const { t, language } = useLanguage();
  const isHi = language === 'hi';

  return (
    <footer className="bg-gray-900 text-white pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="mb-4 bg-white inline-block p-2 rounded-lg">
              <Image
                src="/logo.png"
                alt="Envirotec Enterprises — RO Repair Shop Aurangabad Bihar Logo"
                width={150}
                height={50}
                className="h-10 w-auto object-contain"
              />
            </div>
            <p className="text-gray-400 text-sm mb-4">{t('footerDesc')}</p>
            <p className="text-xs text-gray-400">
              {isHi ? BUSINESS_INFO.hoursHi : BUSINESS_INFO.hoursEn}
            </p>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4 text-white">
              {t('footerServices')}
            </h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <Link href="/repair" className="hover:text-white transition">
                  {t('repairTitle')}
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-white transition">
                  {isHi ? 'सभी आरओ ब्रांड्स सर्विस' : 'All-Brand RO Service'}
                </Link>
              </li>
              <li>
                <Link href="/repair" className="hover:text-white transition">
                  {t('amcTitle')}
                </Link>
              </li>
              <li>
                <Link href="/products" className="hover:text-white transition">
                  {t('softenerTitle')}
                </Link>
              </li>
              <li>
                <Link
                  href="/products#commercial"
                  className="hover:text-white transition"
                >
                  {t('commercialTitle')}
                </Link>
              </li>
              <li>
                <Link
                  href="/products#commercial"
                  className="hover:text-white transition"
                >
                  {t('industrialTitle')}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4 text-white">
              <Link href="/service-areas" className="hover:text-blue-400 transition">
                {t('footerAreas')}
              </Link>
            </h3>
            <ul className="grid grid-cols-2 gap-x-3 gap-y-2 text-sm text-gray-400">
              {SERVICE_AREAS.map((area) => (
                <li key={area.slug}>
                  <Link
                    href={`/service-areas/${area.slug}`}
                    className="hover:text-white transition"
                  >
                    {isHi ? area.nameHi : area.nameEn}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4 text-white">
              {t('footerContact')}
            </h3>
            <ul className="space-y-3 text-sm text-gray-300">
              <li>
                <a
                  href={BUSINESS_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-blue-400 transition"
                >
                  📍 {t('addressVal')}
                </a>
              </li>
              <li>
                📞{' '}
                <a
                  href={`tel:${BUSINESS_INFO.phoneRaw}`}
                  className="hover:text-blue-400 font-semibold"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </li>
              <li>
                📧{' '}
                <a
                  href={`mailto:${BUSINESS_INFO.email}`}
                  className="hover:text-blue-400"
                >
                  {BUSINESS_INFO.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-sm text-center text-gray-400">
          <p>
            &copy; {new Date().getFullYear()} {t('footerRights')}
          </p>
        </div>
      </div>
    </footer>
  );
}
