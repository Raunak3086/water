'use client';

import Link from 'next/link';
import { MapPin, Clock, PhoneCall, Navigation } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { BUSINESS_INFO, SERVICE_AREAS } from '@/data/seoData';

export default function ServiceAreasIndexClient() {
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
            <li className="text-gray-900 font-semibold">
              {isHi ? 'सेवा क्षेत्र' : 'Service Areas'}
            </li>
          </ol>
        </nav>

        <div className="text-center mb-14">
          <h1 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-5">
            {isHi
              ? 'औरंगाबाद जिले में क्षेत्र-वार आरओ रिपेयर एवं सर्विस'
              : 'RO Repair & Water Purifier Service Areas in Aurangabad, Bihar'}
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
            {isHi
              ? 'सिन्हा कॉलेज रोड, रामडीहा शॉप से पूरे औरंगाबाद शहर, दाउदनगर, रफीगंज, नवीनगर, ओबरा, गोह, देव, बारुण, मदनपुर, हसपुरा और कुटुम्बा में तेज़ होम सर्विस।'
              : 'Dispatched from our Sinha College Road, Ramdiha workshop to every major town, market, and residential belt across Aurangabad district.'}
          </p>
        </div>

        {/* Main Workshop Card */}
        <div className="bg-blue-900 text-white rounded-2xl p-6 md:p-8 mb-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h2 className="text-xl md:text-2xl font-bold mb-2">
              {isHi
                ? 'मुख्य आरओ रिपेयर शॉप एवं शोरूम (वॉक-इन सुविधा)'
                : 'Central RO Repair Shop & Showroom (Walk-In Welcome)'}
            </h2>
            <p className="text-blue-100 text-sm md:text-base">
              {isHi ? BUSINESS_INFO.fullAddressHi : BUSINESS_INFO.fullAddressEn} •{' '}
              {isHi ? BUSINESS_INFO.hoursHi : BUSINESS_INFO.hoursEn}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={BUSINESS_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center bg-white text-blue-900 font-bold px-5 py-2.5 rounded-lg hover:bg-blue-50 transition text-sm"
            >
              <Navigation className="w-4 h-4 mr-2" />
              {isHi ? 'मैप दिशा' : 'Get Directions'}
            </a>
            <a
              href={`tel:${BUSINESS_INFO.phoneRaw}`}
              className="inline-flex items-center bg-blue-600 text-white font-bold px-5 py-2.5 rounded-lg hover:bg-blue-700 transition text-sm"
            >
              <PhoneCall className="w-4 h-4 mr-2" />
              {BUSINESS_INFO.phoneShort}
            </a>
          </div>
        </div>

        {/* All Area Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICE_AREAS.map((area) => (
            <Link
              key={area.slug}
              href={`/service-areas/${area.slug}`}
              className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm hover:border-blue-500 hover:shadow-md transition flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-2 mb-3">
                  <h2 className="text-xl font-bold text-gray-900 flex items-center">
                    <MapPin className="w-5 h-5 text-blue-600 mr-2 flex-shrink-0" />
                    {isHi ? area.nameHi : area.nameEn}
                  </h2>
                  <span className="text-xs font-semibold bg-blue-50 text-blue-700 px-2.5 py-1 rounded-full flex-shrink-0">
                    PIN {area.pinCodes.join(', ')}
                  </span>
                </div>
                <p className="text-xs font-semibold text-green-700 mb-3 flex items-center">
                  <Clock className="w-4 h-4 mr-1.5 flex-shrink-0" />
                  {isHi ? area.responseTimeHi : area.responseTimeEn}
                </p>
                <p className="text-sm text-gray-600 mb-4 line-clamp-3">
                  {isHi ? area.descriptionHi : area.descriptionEn}
                </p>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {(isHi ? area.landmarksHi : area.landmarksEn)
                    .slice(0, 4)
                    .map((lm, i) => (
                      <span
                        key={i}
                        className="text-xs bg-gray-100 text-gray-700 px-2 py-0.5 rounded"
                      >
                        {lm}
                      </span>
                    ))}
                </div>
              </div>
              <span className="text-sm font-bold text-blue-600">
                {isHi
                  ? `${area.nameHi} के लिए विवरण देखें →`
                  : `View ${area.nameEn} RO Service →`}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
