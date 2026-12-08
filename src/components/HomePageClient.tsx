'use client';

import Link from 'next/link';
import Image from 'next/image';
import GalleryGrid from '@/components/GalleryGrid';
import {
  PhoneCall,
  MessageCircle,
  Wrench,
  CheckCircle,
  ShieldCheck,
  ThumbsUp,
  Clock,
  Home,
  Building2,
  Factory,
  Settings,
  MapPin,
  ChevronDown,
  Navigation,
  Store,
  HelpCircle,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import {
  BRANDS_SERVICED,
  BUSINESS_INFO,
  HOME_FAQS_EN,
  HOME_FAQS_HI,
  SERVICE_AREAS,
} from '@/data/seoData';

export default function HomePageClient() {
  const { t, language } = useLanguage();
  const isHi = language === 'hi';
  const faqs = isHi ? HOME_FAQS_HI : HOME_FAQS_EN;

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section (Above the Fold) */}
      <section className="relative bg-gradient-to-b from-blue-50 to-white py-14 lg:py-24 overflow-hidden border-b border-blue-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-white border border-blue-200 text-blue-800 px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold shadow-sm mb-6">
              <Store className="w-4 h-4 text-blue-600 flex-shrink-0" />
              <span>
                {isHi
                  ? 'आरओ रिपेयर शॉप एवं सेम-डे होम सर्विस • सिन्हा कॉलेज रोड, रामडीहा, औरंगाबाद (बिहार)'
                  : 'RO Repair Shop & Same-Day Doorstep Service • Sinha College Road, Ramdiha, Aurangabad, Bihar'}
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 tracking-tight mb-6 leading-tight">
              {t('heroTitle1')}{' '}
              <span className="text-blue-600">{t('heroTitleHighlight')}</span>{' '}
              {t('heroTitle2')}
            </h1>
            <p className="text-lg md:text-2xl text-gray-700 mb-8 font-medium">
              {isHi
                ? 'औरंगाबाद और आसपास में नज़दीकी आरओ रिपेयर शॉप, फ़िल्टर चेंज, इंस्टॉलेशन, एएमसी, वाटर सॉफ्टनर और कमर्शियल आरओ प्लांट।'
                : 'Your nearest RO repair shop & technician in Aurangabad, Bihar — Sales, Installation, Same-Day Repair, Filter Change & AMC for Home, Commercial & Industrial.'}
            </p>

            <div className="flex flex-col sm:flex-row justify-center gap-4 mb-10">
              <a
                href={`tel:${BUSINESS_INFO.phoneRaw}`}
                className="flex items-center justify-center bg-blue-600 text-white px-8 py-4 rounded-md font-bold text-lg hover:bg-blue-700 hover:-translate-y-0.5 hover:shadow-xl transition-all duration-300 shadow-lg"
              >
                <PhoneCall className="w-5 h-5 mr-2" />
                {t('btnCallNow')}
              </a>
              <a
                href={BUSINESS_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center bg-green-600 text-white px-8 py-4 rounded-md font-bold text-lg hover:bg-green-700 hover:-translate-y-0.5 hover:shadow-xl transition-all duration-300 shadow-lg"
              >
                <MessageCircle className="w-5 h-5 mr-2" />
                {t('btnWhatsapp')}
              </a>
              <Link
                href="/repair"
                className="flex items-center justify-center bg-white text-blue-600 border-2 border-blue-600 px-8 py-4 rounded-md font-bold text-lg hover:bg-blue-50 hover:-translate-y-0.5 hover:shadow-xl transition-all duration-300 shadow-lg"
              >
                <Wrench className="w-5 h-5 mr-2" />
                {t('btnBookRepair')}
              </Link>
            </div>

            <div className="flex flex-wrap justify-center gap-3 sm:gap-5 text-sm font-semibold text-gray-700">
              <div className="flex items-center bg-white border border-gray-100 px-4 py-2 rounded-full shadow-sm">
                <ShieldCheck className="w-5 h-5 text-blue-500 mr-2" />
                {t('badgeTrusted')}
              </div>
              <div className="flex items-center bg-white border border-gray-100 px-4 py-2 rounded-full shadow-sm">
                <Settings className="w-5 h-5 text-blue-500 mr-2" />
                {t('badgeExp')}
              </div>
              <div className="flex items-center bg-white border border-gray-100 px-4 py-2 rounded-full shadow-sm">
                <ThumbsUp className="w-5 h-5 text-blue-500 mr-2" />
                {t('badgeCustomers')}
              </div>
              <div className="flex items-center bg-white border border-gray-100 px-4 py-2 rounded-full shadow-sm">
                <Clock className="w-5 h-5 text-blue-500 mr-2" />
                {t('badgeSameDay')}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Local Shop & Same-Day Visit Banner */}
      <section className="bg-blue-900 text-white py-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center justify-between gap-4 text-sm md:text-base">
          <div className="flex items-start sm:items-center gap-3 text-center sm:text-left">
            <MapPin className="w-5 h-5 text-blue-300 flex-shrink-0 mt-0.5 sm:mt-0" />
            <span>
              <strong>
                {isHi ? 'हमारी शॉप:' : 'Visit Our RO Shop:'}
              </strong>{' '}
              {isHi ? BUSINESS_INFO.fullAddressHi : BUSINESS_INFO.fullAddressEn}{' '}
              • {isHi ? BUSINESS_INFO.hoursHi : BUSINESS_INFO.hoursEn}
            </span>
          </div>
          <div className="flex items-center gap-3 flex-shrink-0">
            <a
              href={BUSINESS_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center bg-white text-blue-900 px-4 py-2 rounded-md font-bold text-sm hover:bg-blue-50 transition"
            >
              <Navigation className="w-4 h-4 mr-1.5" />
              {isHi ? 'गूगल मैप दिशा' : 'Get Shop Directions'}
            </a>
            <Link
              href="/service-areas"
              className="inline-flex items-center border border-blue-300 text-white px-4 py-2 rounded-md font-semibold text-sm hover:bg-blue-800 transition"
            >
              {isHi ? 'सभी सेवा क्षेत्र' : 'All Service Areas'}
            </Link>
          </div>
        </div>
      </section>

      {/* Section 1: What We Do */}
      <section className="py-16 md:py-20 bg-white" id="services">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              {t('whatWeDoTitle')}
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              {t('whatWeDoSub')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-8 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col h-full">
              <div className="w-14 h-14 bg-blue-100 rounded-lg flex items-center justify-center mb-6">
                <Home className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                {t('homeServicesTitle')}
              </h3>
              <p className="text-gray-600 mb-6 flex-grow">
                {t('homeServicesDesc')}
              </p>
              <div className="flex items-center justify-between pt-2 border-t border-gray-100">
                <Link
                  href="/repair"
                  className="text-blue-600 font-bold hover:text-blue-700 flex items-center"
                >
                  {isHi ? 'रिपेयर व सर्विस देखें' : 'Book RO Repair'}{' '}
                  <ChevronDown className="w-4 h-4 ml-1 -rotate-90" />
                </Link>
                <Link
                  href="/services"
                  className="text-sm text-gray-500 hover:text-blue-600 font-medium"
                >
                  {t('learnMore')}
                </Link>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-8 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col h-full">
              <div className="w-14 h-14 bg-blue-100 rounded-lg flex items-center justify-center mb-6">
                <Building2 className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                {t('commercialTitle')}
              </h3>
              <p className="text-gray-600 mb-6 flex-grow">
                {t('commercialDesc')}
              </p>
              <Link
                href="/products#commercial"
                className="text-blue-600 font-bold hover:text-blue-700 flex items-center pt-2 border-t border-gray-100"
              >
                {t('learnMore')} <ChevronDown className="w-4 h-4 ml-1 -rotate-90" />
              </Link>
            </div>

            <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-8 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col h-full">
              <div className="w-14 h-14 bg-blue-100 rounded-lg flex items-center justify-center mb-6">
                <Factory className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                {t('industrialTitle')}
              </h3>
              <p className="text-gray-600 mb-6 flex-grow">
                {t('industrialDesc')}
              </p>
              <Link
                href="/products#commercial"
                className="text-blue-600 font-bold hover:text-blue-700 flex items-center pt-2 border-t border-gray-100"
              >
                {t('learnMore')} <ChevronDown className="w-4 h-4 ml-1 -rotate-90" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* All RO Brands Serviced */}
      <section className="py-16 bg-blue-50/50 border-y border-blue-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">
              {isHi
                ? 'औरंगाबाद में सभी प्रमुख आरओ ब्रांड्स की रिपेयर और सर्विस'
                : 'All-Brand RO Repair & Filter Service Center in Aurangabad'}
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              {isHi
                ? 'कैंट, एक्वागार्ड, लिवप्योर, प्यूरिट, ब्लू स्टार, एओ स्मिथ और कस्टम आरओ के लिए ओरिजिनल स्पेयर पार्ट्स के साथ सेम-डे सर्विस।'
                : 'Same-day doorstep service and genuine spare parts for Kent, Aquaguard, Livpure, Pureit, Blue Star, AO Smith & custom RO systems.'}
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {BRANDS_SERVICED.map((brand) => (
              <div
                key={brand.slug}
                className="bg-white rounded-xl p-5 border border-gray-200 shadow-sm hover:border-blue-400 transition"
              >
                <h3 className="font-bold text-gray-900 text-lg mb-1.5">
                  {brand.name}
                </h3>
                <p className="text-sm text-gray-600">
                  {isHi ? brand.specialtyHi : brand.specialtyEn}
                </p>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link
              href="/services"
              className="inline-flex items-center bg-blue-600 text-white px-6 py-3 rounded-md font-bold hover:bg-blue-700 transition"
            >
              {isHi
                ? 'सभी आरओ सर्विस और चेकलिस्ट देखें'
                : 'Explore Full RO Services & Checklist'}
            </Link>
          </div>
        </div>
      </section>

      {/* Section 2: Home Services Focus */}
      <section className="py-16 md:py-20 bg-gray-50" id="home-services">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              {t('homeSolutionsTitle')}
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              {t('homeSolutionsSub')}
            </p>
          </div>

          <div className="space-y-16">
            {/* RO Purifiers */}
            <div className="flex flex-col md:flex-row items-center gap-12">
              <div className="w-full md:w-1/2">
                <div className="aspect-video relative rounded-xl overflow-hidden shadow-lg border border-gray-100 bg-white">
                  <Image
                    src="/ro-purifier.jpeg"
                    alt="Alkaline RO Water Purifier sales, installation and repair in Aurangabad Bihar"
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover object-top"
                  />
                </div>
              </div>
              <div className="w-full md:w-1/2">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  {t('roTitle')}
                </h3>
                <ul className="space-y-3 mb-6 text-gray-700">
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />{' '}
                    <span>{t('roFeat1')}</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />{' '}
                    <span>{t('roFeat2')}</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />{' '}
                    <span>{t('roFeat3')}</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />{' '}
                    <span>{t('roFeat4')}</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />{' '}
                    <span>{t('roFeat5')}</span>
                  </li>
                </ul>
                <Link
                  href="/products"
                  className="inline-flex items-center bg-blue-600 text-white px-6 py-3 rounded-md font-bold hover:bg-blue-700 transition"
                >
                  {t('navProducts')}
                </Link>
              </div>
            </div>

            {/* Water Softeners */}
            <div className="flex flex-col md:flex-row-reverse items-center gap-12">
              <div className="w-full md:w-1/2">
                <div className="aspect-video relative rounded-xl overflow-hidden shadow-lg border border-gray-100 bg-white">
                  <Image
                    src="/bathroom-softner-new.jpeg"
                    alt="Water Softener for hard borewell water in Aurangabad Bihar"
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover object-top"
                  />
                </div>
              </div>
              <div className="w-full md:w-1/2">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  {t('softenerTitle')}
                </h3>
                <ul className="space-y-3 mb-6 text-gray-700">
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />{' '}
                    <span>{t('softFeat1')}</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />{' '}
                    <span>{t('softFeat2')}</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />{' '}
                    <span>{t('softFeat3')}</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />{' '}
                    <span>{t('softFeat4')}</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />{' '}
                    <span>{t('softFeat5')}</span>
                  </li>
                </ul>
                <Link
                  href="/products"
                  className="inline-flex items-center bg-blue-600 text-white px-6 py-3 rounded-md font-bold hover:bg-blue-700 transition"
                >
                  {t('navProducts')}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Commercial Solutions */}
      <section className="py-16 md:py-20 bg-white" id="commercial">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              {t('commercialSectionTitle')}
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              {t('commercialSectionSub')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="border border-gray-200 rounded-xl p-8 hover:border-blue-500 transition shadow-sm bg-white">
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {t('roPlantTitle')}
              </h3>
              <p className="text-gray-600">{t('roPlantDesc')}</p>
            </div>
            <div className="border border-gray-200 rounded-xl p-8 hover:border-blue-500 transition shadow-sm bg-white">
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {t('softPlantTitle')}
              </h3>
              <p className="text-gray-600">{t('softPlantDesc')}</p>
            </div>
            <div className="border border-gray-200 rounded-xl p-8 hover:border-blue-500 transition shadow-sm bg-white">
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {t('coolerTitle')}
              </h3>
              <p className="text-gray-600">{t('coolerDesc')}</p>
            </div>
            <div className="border border-gray-200 rounded-xl p-8 hover:border-blue-500 transition shadow-sm bg-white">
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {t('bagFilterTitle')}
              </h3>
              <p className="text-gray-600">{t('bagFilterDesc')}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Section: Industrial Solutions */}
      <section className="py-16 md:py-20 bg-gray-50" id="industrial">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              {t('industrialSectionTitle')}
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              {t('industrialSectionSub')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="border border-gray-200 rounded-xl p-8 hover:border-blue-500 transition shadow-sm bg-white">
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {t('indRoTitle')}
              </h3>
              <p className="text-gray-600">{t('indRoDesc')}</p>
            </div>
            <div className="border border-gray-200 rounded-xl p-8 hover:border-blue-500 transition shadow-sm bg-white">
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {t('etpStpTitle')}
              </h3>
              <p className="text-gray-600">{t('etpStpDesc')}</p>
            </div>
            <div className="border border-gray-200 rounded-xl p-8 hover:border-blue-500 transition shadow-sm bg-white">
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {t('dmPlantTitle')}
              </h3>
              <p className="text-gray-600">{t('dmPlantDesc')}</p>
            </div>
            <div className="border border-gray-200 rounded-xl p-8 hover:border-blue-500 transition shadow-sm bg-white">
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {t('membraneTitle')}
              </h3>
              <p className="text-gray-600">{t('membraneDesc')}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Real Installation & Workshop Gallery */}
      <GalleryGrid />

      {/* Section 4: Why Choose Us */}
      <section className="py-16 md:py-20 bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold mb-4">{t('whyChooseTitle')}</h2>
            <p className="text-blue-100 text-lg max-w-2xl mx-auto">
              {t('whyChooseSub')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center p-6 bg-blue-700/50 rounded-xl">
              <h3 className="text-xl font-bold mb-2">{t('f1Title')}</h3>
              <p className="text-blue-100 text-sm">{t('f1Desc')}</p>
            </div>
            <div className="text-center p-6 bg-blue-700/50 rounded-xl">
              <h3 className="text-xl font-bold mb-2">{t('f2Title')}</h3>
              <p className="text-blue-100 text-sm">{t('f2Desc')}</p>
            </div>
            <div className="text-center p-6 bg-blue-700/50 rounded-xl">
              <h3 className="text-xl font-bold mb-2">{t('f3Title')}</h3>
              <p className="text-blue-100 text-sm">{t('f3Desc')}</p>
            </div>
            <div className="text-center p-6 bg-blue-700/50 rounded-xl">
              <h3 className="text-xl font-bold mb-2">{t('f4Title')}</h3>
              <p className="text-blue-100 text-sm">{t('f4Desc')}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Area-Wise RO Service Coverage (Hyper-Local Internal Links) */}
      <section className="py-16 md:py-20 bg-white" id="service-areas">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              {isHi
                ? 'औरंगाबाद जिले में क्षेत्र-वार आरओ सर्विस एवं रिपेयर'
                : 'Area-Wise RO Service & Repair Across Aurangabad District, Bihar'}
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              {t('serviceAreasSub')}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {SERVICE_AREAS.map((area) => (
              <Link
                key={area.slug}
                href={`/service-areas/${area.slug}`}
                className="group bg-gray-50 hover:bg-blue-50 border border-gray-200 hover:border-blue-400 rounded-xl p-5 transition flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="inline-flex items-center font-bold text-gray-900 group-hover:text-blue-700 text-lg">
                      <MapPin className="w-5 h-5 text-blue-600 mr-2 flex-shrink-0" />
                      {isHi ? area.nameHi : area.nameEn}
                    </span>
                    <span className="text-xs font-semibold bg-white border border-gray-200 text-gray-600 px-2.5 py-0.5 rounded-full">
                      {area.pinCodes.join(', ')}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mb-3">
                    {isHi ? area.responseTimeHi : area.responseTimeEn}
                  </p>
                </div>
                <span className="text-sm font-bold text-blue-600 group-hover:underline">
                  {isHi
                    ? `${area.nameHi} आरओ सर्विस देखें →`
                    : `RO Service in ${area.nameEn} →`}
                </span>
              </Link>
            ))}
          </div>

          <p className="text-sm text-gray-500 mt-8 text-center">
            {t('serviceAreasNote')}
          </p>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 md:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              {t('testimonialsTitle')}
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              {t('testimonialsSub')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-between">
              <p className="text-gray-600 italic mb-6">{t('t1Quote')}</p>
              <div>
                <h3 className="font-bold text-gray-900">{t('t1Author')}</h3>
                <p className="text-sm text-gray-500">{t('t1Loc')}</p>
              </div>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-between">
              <p className="text-gray-600 italic mb-6">{t('t2Quote')}</p>
              <div>
                <h3 className="font-bold text-gray-900">{t('t2Author')}</h3>
                <p className="text-sm text-gray-500">{t('t2Loc')}</p>
              </div>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-between">
              <p className="text-gray-600 italic mb-6">{t('t3Quote')}</p>
              <div>
                <h3 className="font-bold text-gray-900">{t('t3Author')}</h3>
                <p className="text-sm text-gray-500">{t('t3Loc')}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section className="py-16 md:py-20 bg-white" id="faq">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-3 flex items-center justify-center gap-2">
              <HelpCircle className="w-7 h-7 text-blue-600" />
              {isHi
                ? 'अक्सर पूछे जाने वाले सवाल (FAQ)'
                : 'Frequently Asked Questions — RO Service & Repair in Aurangabad'}
            </h2>
            <p className="text-gray-600">
              {isHi
                ? 'औरंगाबाद में आरओ रिपेयर शॉप, होम विजिट, फिल्टर चार्ज और सॉफ्टनर के बारे में जानकारी।'
                : 'Answers about our RO repair shop, same-day doorstep service, brands serviced, and water softeners.'}
            </p>
          </div>
          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <details
                key={idx}
                className="group bg-gray-50 border border-gray-200 rounded-xl p-5 open:bg-blue-50/40 open:border-blue-300 transition"
                open={idx === 0}
              >
                <summary className="font-bold text-gray-900 cursor-pointer list-none flex items-center justify-between gap-4">
                  <span>{faq.q}</span>
                  <ChevronDown className="w-5 h-5 text-blue-600 flex-shrink-0 group-open:rotate-180 transition-transform" />
                </summary>
                <p className="text-gray-700 mt-3 text-sm md:text-base leading-relaxed">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gray-900 text-white text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-4">{t('ctaTitle')}</h2>
          <p className="text-gray-300 text-lg mb-8">{t('ctaSub')}</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a
              href={`tel:${BUSINESS_INFO.phoneRaw}`}
              className="flex items-center justify-center bg-blue-600 text-white px-8 py-4 rounded-md font-bold text-lg hover:bg-blue-700 transition"
            >
              <PhoneCall className="w-5 h-5 mr-2" />
              {t('btnCallNow')}
            </a>
            <a
              href={BUSINESS_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center bg-green-600 text-white px-8 py-4 rounded-md font-bold text-lg hover:bg-green-700 transition"
            >
              <MessageCircle className="w-5 h-5 mr-2" />
              {t('btnWhatsapp')}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
