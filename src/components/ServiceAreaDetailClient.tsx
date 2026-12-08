'use client';

import Link from 'next/link';
import {
  MapPin,
  Clock,
  PhoneCall,
  MessageCircle,
  Wrench,
  CheckCircle,
  Droplets,
  Navigation,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import {
  BRANDS_SERVICED,
  BUSINESS_INFO,
  SERVICE_AREAS,
  ServiceArea,
} from '@/data/seoData';

export default function ServiceAreaDetailClient({ area }: { area: ServiceArea }) {
  const { t, language } = useLanguage();
  const isHi = language === 'hi';

  const landmarks = isHi ? area.landmarksHi : area.landmarksEn;
  const services = isHi
    ? area.recommendedServicesHi
    : area.recommendedServicesEn;
  const faqs = isHi ? area.faqHi : area.faqEn;
  const nearbyAreas = SERVICE_AREAS.filter((a) => a.slug !== area.slug).slice(
    0,
    6
  );

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <nav aria-label="Breadcrumb" className="text-sm text-gray-500 mb-6">
          <ol className="flex flex-wrap items-center space-x-2">
            <li>
              <Link href="/" className="hover:text-blue-600">
                {t('navHome')}
              </Link>
            </li>
            <li>/</li>
            <li>
              <Link href="/service-areas" className="hover:text-blue-600">
                {isHi ? 'सेवा क्षेत्र' : 'Service Areas'}
              </Link>
            </li>
            <li>/</li>
            <li className="text-gray-900 font-semibold">
              {isHi ? area.nameHi : area.nameEn}
            </li>
          </ol>
        </nav>

        {/* Hero Card */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 md:p-10 mb-10">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="inline-flex items-center text-xs font-bold bg-blue-50 text-blue-700 px-3 py-1 rounded-full">
              <MapPin className="w-3.5 h-3.5 mr-1.5" />
              PIN: {area.pinCodes.join(', ')}
            </span>
            <span className="inline-flex items-center text-xs font-bold bg-green-50 text-green-700 px-3 py-1 rounded-full">
              <Clock className="w-3.5 h-3.5 mr-1.5" />
              {isHi ? area.responseTimeHi : area.responseTimeEn}
            </span>
            <span className="text-xs font-semibold text-gray-500">
              {area.distanceFromShop}
            </span>
          </div>

          <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
            {isHi ? area.headlineHi : area.headlineEn}
          </h1>
          <p className="text-lg text-gray-700 mb-8 leading-relaxed">
            {isHi ? area.descriptionHi : area.descriptionEn}
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href={`tel:${BUSINESS_INFO.phoneRaw}`}
              className="inline-flex items-center justify-center bg-blue-600 text-white font-bold px-7 py-3.5 rounded-lg hover:bg-blue-700 transition"
            >
              <PhoneCall className="w-5 h-5 mr-2" />
              {t('btnCallNow')}
            </a>
            <a
              href={BUSINESS_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center bg-green-600 text-white font-bold px-7 py-3.5 rounded-lg hover:bg-green-700 transition"
            >
              <MessageCircle className="w-5 h-5 mr-2" />
              {t('btnWhatsapp')}
            </a>
            <Link
              href="/repair"
              className="inline-flex items-center justify-center border-2 border-blue-600 text-blue-600 font-bold px-7 py-3.5 rounded-lg hover:bg-blue-50 transition"
            >
              <Wrench className="w-5 h-5 mr-2" />
              {t('btnBookRepair')}
            </Link>
          </div>
        </div>

        {/* Local Water Profile + Landmarks */}
        <div className="grid md:grid-cols-2 gap-8 mb-10">
          <div className="bg-white rounded-xl border border-gray-200 p-7 shadow-sm">
            <h2 className="text-xl font-bold text-gray-900 mb-3 flex items-center">
              <Droplets className="w-5 h-5 text-blue-600 mr-2" />
              {isHi
                ? `${area.nameHi} में पानी की गुणवत्ता व TDS जानकारी`
                : `Local Water Quality & TDS Notes in ${area.nameEn}`}
            </h2>
            <p className="text-gray-700 text-sm md:text-base leading-relaxed">
              {isHi ? area.waterProfileHi : area.waterProfileEn}
            </p>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-7 shadow-sm">
            <h2 className="text-xl font-bold text-gray-900 mb-3 flex items-center">
              <MapPin className="w-5 h-5 text-blue-600 mr-2" />
              {isHi
                ? `${area.nameHi} में कवर किए जाने वाले प्रमुख स्थान`
                : `Localities & Landmarks Covered in ${area.nameEn}`}
            </h2>
            <div className="flex flex-wrap gap-2 mt-4">
              {landmarks.map((lm, i) => (
                <span
                  key={i}
                  className="text-sm bg-blue-50 text-blue-800 font-medium px-3 py-1.5 rounded-lg border border-blue-100"
                >
                  {lm}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Recommended Services */}
        <div className="bg-white rounded-xl border border-gray-200 p-7 md:p-8 shadow-sm mb-10">
          <h2 className="text-2xl font-bold text-gray-900 mb-5">
            {isHi
              ? `${area.nameHi} में हमारी प्रमुख सेवाएं`
              : `RO & Water Treatment Services Available in ${area.nameEn}`}
          </h2>
          <ul className="grid sm:grid-cols-2 gap-4">
            {services.map((srv, idx) => (
              <li key={idx} className="flex items-start text-gray-700">
                <CheckCircle className="w-5 h-5 text-green-600 mr-2.5 flex-shrink-0 mt-0.5" />
                <span>{srv}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Brands Serviced */}
        <div className="bg-white rounded-xl border border-gray-200 p-7 md:p-8 shadow-sm mb-10">
          <h2 className="text-xl font-bold text-gray-900 mb-4">
            {isHi
              ? `${area.nameHi} में सभी ब्रांड्स की आरओ रिपेयर`
              : `All RO Brands Serviced in ${area.nameEn}`}
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {BRANDS_SERVICED.map((b) => (
              <div
                key={b.slug}
                className="bg-gray-50 border border-gray-200 rounded-lg p-3"
              >
                <div className="font-bold text-gray-900 text-sm">{b.name}</div>
                <div className="text-xs text-gray-600 mt-0.5">
                  {isHi ? b.specialtyHi : b.specialtyEn}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Local FAQs */}
        {faqs.length > 0 && (
          <div className="bg-white rounded-xl border border-gray-200 p-7 md:p-8 shadow-sm mb-10">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              {isHi
                ? `${area.nameHi} आरओ सर्विस से जुड़े सवाल`
                : `FAQs — RO Service in ${area.nameEn}`}
            </h2>
            <div className="space-y-4">
              {faqs.map((faq, i) => (
                <div key={i} className="border-b border-gray-100 pb-4 last:border-none last:pb-0">
                  <h3 className="font-bold text-gray-900 mb-1">{faq.q}</h3>
                  <p className="text-sm text-gray-600">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Shop Address & Nearby Areas */}
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-blue-900 text-white rounded-xl p-7">
            <h2 className="text-lg font-bold mb-2">
              {isHi ? 'नज़दीकी आरओ शॉप पता' : 'Nearest RO Repair Shop Address'}
            </h2>
            <p className="text-blue-100 text-sm mb-4">
              {isHi ? BUSINESS_INFO.fullAddressHi : BUSINESS_INFO.fullAddressEn}
              <br />
              {isHi ? BUSINESS_INFO.hoursHi : BUSINESS_INFO.hoursEn}
            </p>
            <a
              href={BUSINESS_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center bg-white text-blue-900 font-bold px-4 py-2 rounded-lg text-sm hover:bg-blue-50 transition"
            >
              <Navigation className="w-4 h-4 mr-1.5" />
              {isHi ? 'गूगल मैप खोलें' : 'Get Shop Directions'}
            </a>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-7">
            <h2 className="text-lg font-bold text-gray-900 mb-3">
              {isHi ? 'अन्य नजदीकी सेवा क्षेत्र' : 'Other Nearby Service Areas'}
            </h2>
            <div className="flex flex-wrap gap-2">
              {nearbyAreas.map((other) => (
                <Link
                  key={other.slug}
                  href={`/service-areas/${other.slug}`}
                  className="text-xs font-semibold bg-gray-100 hover:bg-blue-50 hover:text-blue-700 text-gray-800 px-3 py-1.5 rounded-full border border-gray-200 transition"
                >
                  {isHi ? other.nameHi : other.nameEn}
                </Link>
              ))}
              <Link
                href="/service-areas"
                className="text-xs font-bold text-blue-600 px-2 py-1.5 hover:underline"
              >
                {isHi ? 'सभी क्षेत्र देखें →' : 'View All Areas →'}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
