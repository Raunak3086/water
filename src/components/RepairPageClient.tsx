'use client';

import Link from 'next/link';
import {
  Wrench,
  Shield,
  CheckCircle,
  PhoneCall,
  MessageCircle,
  MapPin,
  Store,
} from 'lucide-react';
import RepairForm from '@/components/RepairForm';
import { useLanguage } from '@/context/LanguageContext';
import { BRANDS_SERVICED, BUSINESS_INFO, SERVICE_AREAS } from '@/data/seoData';

const REPAIR_FAQS_EN = [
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

const REPAIR_FAQS_HI = [
  {
    q: 'क्या आप औरंगाबाद में कैंट, एक्वागार्ड, लिवप्योर और प्यूरिट आरओ की रिपेयर करते हैं?',
    a: 'जी हाँ! हमारे तकनीशियन कैंट, एक्वागार्ड, लिवप्योर, प्यूरिट, ब्लू स्टार, एओ स्मिथ और सभी असेंबल्ड आरओ के लिए ओरिजिनल मेम्ब्रैन, फिल्टर, पंप और एडेप्टर के साथ होम सर्विस देते हैं।',
  },
  {
    q: 'क्या मैं सीधे आपकी आरओ रिपेयर शॉप पर आ सकता हूँ या होम विजिट बुक करूं?',
    a: 'दोनों सुविधाएं उपलब्ध हैं। आप 29, सिन्हा कॉलेज रोड, देवकृति रिसॉर्ट के पास, रामडीहा, औरंगाबाद स्थित शॉप पर आ सकते हैं या +91 98734 06777 पर सेम-डे होम विजिट बुक कर सकते हैं।',
  },
  {
    q: 'क्या आरओ सर्विस के साथ पानी का टीडीएस चेक किया जाता है?',
    a: 'जी हाँ, हर रिपेयर और एएमसी विजिट में डिजिटल मीटर से फ्री टीडीएस और वाटर क्वालिटी चेकिंग की जाती है।',
  },
];

export default function RepairPageClient() {
  const { t, language } = useLanguage();
  const isHi = language === 'hi';
  const faqs = isHi ? REPAIR_FAQS_HI : REPAIR_FAQS_EN;

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 pt-8 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <nav aria-label="Breadcrumb" className="text-sm text-gray-500 mb-6">
          <ol className="flex items-center space-x-2">
            <li>
              <Link href="/" className="hover:text-blue-600">
                {t('navHome')}
              </Link>
            </li>
            <li>/</li>
            <li className="text-gray-900 font-semibold">{t('navRepair')}</li>
          </ol>
        </nav>

        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-blue-50 border border-blue-200 text-blue-800 px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold mb-4">
            <Store className="w-4 h-4 text-blue-600" />
            <span>
              {isHi
                ? 'औरंगाबाद में वॉक-इन आरओ रिपेयर शॉप और सेम-डे होम सर्विस'
                : 'Walk-In RO Repair Shop & Same-Day Doorstep Technician in Aurangabad, Bihar'}
            </span>
          </div>
          <h1 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-5">
            {t('repairHeroTitle')}
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
            {t('repairHeroSub')}
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left Column - Details */}
          <div>
            <div className="bg-white rounded-xl shadow-md p-8 border border-gray-100 mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <Wrench className="w-6 h-6 text-blue-600 mr-3" />{' '}
                {t('commonProblemsTitle')}
              </h2>
              <div className="grid grid-cols-1 gap-6">
                <div className="border-l-4 border-blue-600 pl-4">
                  <h3 className="font-bold text-gray-900 text-lg">{t('p1Title')}</h3>
                  <p className="text-gray-600">{t('p1Desc')}</p>
                </div>
                <div className="border-l-4 border-blue-600 pl-4">
                  <h3 className="font-bold text-gray-900 text-lg">{t('p2Title')}</h3>
                  <p className="text-gray-600">{t('p2Desc')}</p>
                </div>
                <div className="border-l-4 border-blue-600 pl-4">
                  <h3 className="font-bold text-gray-900 text-lg">{t('p3Title')}</h3>
                  <p className="text-gray-600">{t('p3Desc')}</p>
                </div>
                <div className="border-l-4 border-blue-600 pl-4">
                  <h3 className="font-bold text-gray-900 text-lg">{t('p4Title')}</h3>
                  <p className="text-gray-600">{t('p4Desc')}</p>
                </div>
                <div className="border-l-4 border-blue-600 pl-4">
                  <h3 className="font-bold text-gray-900 text-lg">{t('p5Title')}</h3>
                  <p className="text-gray-600">{t('p5Desc')}</p>
                </div>
                <div className="border-l-4 border-blue-600 pl-4">
                  <h3 className="font-bold text-gray-900 text-lg">{t('p6Title')}</h3>
                  <p className="text-gray-600">{t('p6Desc')}</p>
                </div>
              </div>
            </div>

            {/* Brands & Genuine Spares */}
            <div className="bg-white rounded-xl shadow-md p-8 border border-gray-100 mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                <CheckCircle className="w-6 h-6 text-green-600 mr-3" />
                {isHi
                  ? 'हम किन ब्रांड्स की आरओ रिपेयर करते हैं?'
                  : 'Brands We Repair & Service'}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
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

            <div className="bg-white rounded-xl shadow-md p-8 border border-gray-100 mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                <Shield className="w-6 h-6 text-blue-600 mr-3" />{' '}
                {t('amcSectionTitle')}
              </h2>

              <div className="space-y-6 mt-6">
                <div className="border rounded-xl p-5 bg-gray-50">
                  <h3 className="font-bold text-lg text-blue-600 mb-2">
                    {t('amcBasicTitle')}
                  </h3>
                  <p className="text-gray-700 text-sm">{t('amcBasicFeatures')}</p>
                </div>
                <div className="border border-blue-500 rounded-xl p-5 bg-blue-50/40">
                  <h3 className="font-bold text-lg text-blue-700 mb-2">
                    {t('amcStandardTitle')}
                  </h3>
                  <p className="text-gray-700 text-sm">
                    {t('amcStandardFeatures')}
                  </p>
                </div>
                <div className="border rounded-xl p-5 bg-gray-50">
                  <h3 className="font-bold text-lg text-blue-600 mb-2">
                    {t('amcPremiumTitle')}
                  </h3>
                  <p className="text-gray-700 text-sm">
                    {t('amcPremiumFeatures')}
                  </p>
                </div>
              </div>
            </div>

            {/* Repair FAQs */}
            <div className="bg-white rounded-xl shadow-md p-8 border border-gray-100">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                {isHi ? 'रिपेयर से जुड़े सवाल' : 'RO Repair & Service FAQs'}
              </h2>
              <div className="space-y-4">
                {faqs.map((faq, idx) => (
                  <div key={idx} className="border-b border-gray-100 pb-4 last:border-none last:pb-0">
                    <h3 className="font-bold text-gray-900 mb-1.5">{faq.q}</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">{faq.a}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Form */}
          <div>
            <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-200 sticky top-24">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                {t('btnBookRepair')}
              </h2>
              <p className="text-gray-600 mb-6">{t('ctaSub')}</p>
              <RepairForm />

              <div className="mt-8 pt-6 border-t border-gray-100 flex flex-col sm:flex-row gap-4">
                <a
                  href={`tel:${BUSINESS_INFO.phoneRaw}`}
                  className="flex-1 flex items-center justify-center bg-blue-600 text-white font-bold py-3 px-4 rounded-md hover:bg-blue-700 transition"
                >
                  <PhoneCall className="w-5 h-5 mr-2" />
                  {t('btnCallNow')}
                </a>
                <a
                  href={BUSINESS_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center bg-green-600 text-white font-bold py-3 px-4 rounded-md hover:bg-green-700 transition"
                >
                  <MessageCircle className="w-5 h-5 mr-2" />
                  {t('btnWhatsapp')}
                </a>
              </div>

              <div className="mt-6 pt-5 border-t border-gray-100">
                <p className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-2.5 flex items-center">
                  <MapPin className="w-4 h-4 text-blue-600 mr-1.5" />
                  {isHi ? 'नज़दीकी सेवा क्षेत्र' : 'Areas Covered Today'}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {SERVICE_AREAS.map((area) => (
                    <Link
                      key={area.slug}
                      href={`/service-areas/${area.slug}`}
                      className="text-xs bg-gray-100 hover:bg-blue-50 hover:text-blue-700 text-gray-700 px-2.5 py-1 rounded-md transition"
                    >
                      {isHi ? area.nameHi : area.nameEn}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
