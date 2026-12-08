'use client';

import Link from 'next/link';
import {
  CheckCircle,
  Wrench,
  PhoneCall,
  MessageCircle,
  Droplets,
  MapPin,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { BRANDS_SERVICED, BUSINESS_INFO, SERVICE_AREAS } from '@/data/seoData';

const SERVICE_STEPS_EN = [
  {
    step: '01',
    title: 'Raw & Pure Water TDS Check',
    desc: 'Free digital TDS and hardness check before starting any work.',
  },
  {
    step: '02',
    title: 'Full Component Inspection',
    desc: 'Testing sediment/carbon filters, RO membrane, booster pump pressure, SMPS & auto-cut valve.',
  },
  {
    step: '03',
    title: 'Upfront Transparent Quote',
    desc: 'Clear pricing before replacing any spare part—no hidden visit surprises.',
  },
  {
    step: '04',
    title: 'Genuine Spares & Sanitization',
    desc: 'Authentic cartridges & membrane installation plus storage tank cleaning and final TDS calibration.',
  },
];

const SERVICE_STEPS_HI = [
  {
    step: '01',
    title: 'फ्री डिजिटल टीडीएस चेकिंग',
    desc: 'काम शुरू करने से पहले रॉ और प्योर पानी के TDS की मुफ्त जांच।',
  },
  {
    step: '02',
    title: 'संपूर्ण मशीन जांच',
    desc: 'सेडीमेंट/कार्बन फिल्टर, मेम्ब्रैन, बूस्टर पंप प्रेशर, SMPS और ऑटो-कट वाल्व की टेस्टिंग।',
  },
  {
    step: '03',
    title: 'पारदर्शी रेट की जानकारी',
    desc: 'कोई भी पार्ट बदलने से पहले स्पष्ट कीमत बताई जाती है।',
  },
  {
    step: '04',
    title: 'ओरिजिनल पार्ट्स व टैंक क्लीनिंग',
    desc: 'असली फिल्टर/मेम्ब्रैन लगाकर टैंक की सफाई और फाइनल TDS सेटिंग।',
  },
];

export default function ServicesPageClient() {
  const { t, language } = useLanguage();
  const isHi = language === 'hi';
  const steps = isHi ? SERVICE_STEPS_HI : SERVICE_STEPS_EN;

  const coreServices = isHi
    ? [
        {
          title: 'सेम-डे आरओ रिपेयर और सर्विस',
          desc: 'लीकेज, कम पानी आना, खराब स्वाद, मोटर वाइब्रेशन, लगातार वेस्ट वाटर बहना या मशीन बंद होने की तुरंत मरम्मत।',
        },
        {
          title: 'आरओ फिल्टर एवं मेम्ब्रैन रिप्लेसमेंट',
          desc: 'सेडीमेंट, प्री-कार्बन, पोस्ट-कार्बन, मिनरल/एल्केलाइन कार्ट्रिज और हाई-TDS आरओ मेम्ब्रैन का बदलाव।',
        },
        {
          title: 'नया आरओ इंस्टॉलेशन और शिफ्टिंग',
          desc: 'नए या पुराने आरओ प्यूरीफायर का सुरक्षित अनइंस्टॉलेशन और नए घर/ऑफिस में री-इंस्टॉलेशन।',
        },
        {
          title: 'एनुअल मेंटेनेंस कॉन्ट्रैक्ट (AMC)',
          desc: 'साल भर चिंतामुक्त सुरक्षा—रेगुलर सर्विसिंग, फिल्टर बदलाव और प्राथमिकता सेम-डे विजिट।',
        },
        {
          title: 'वाटर सॉफ्टनर इंस्टॉलेशन व रिचार्ज',
          desc: 'खारे बोरवेल पानी के लिए बाथरूम और पूरे घर के सॉफ्टनर की बिक्री, इंस्टॉलेशन और रेजिन सर्विस।',
        },
        {
          title: 'कमर्शियल एवं इंडस्ट्रियल आरओ सर्विस',
          desc: 'होटल, स्कूल, अस्पताल व फैक्ट्रियों के 25–10,000 LPH आरओ प्लांट, वाटर कूलर और ETP/STP मेंटेनेंस।',
        },
      ]
    : [
        {
          title: 'Same-Day RO Repair & Breakdown Service',
          desc: 'Quick resolution for water leakage, low flow, bad taste/odour, loud pump noise, continuous reject water, or power failure.',
        },
        {
          title: 'RO Filter Kit & Membrane Replacement',
          desc: 'Genuine spun pre-filter, sediment, activated carbon, post-carbon, alkaline/copper cartridge, and high-TDS RO membrane change.',
        },
        {
          title: 'RO Installation & Uninstallation / Shifting',
          desc: 'Clean wall-mounting, inlet plumbing, reject pipe setup, and safe relocation of domestic & under-sink RO purifiers.',
        },
        {
          title: 'Annual Maintenance Contracts (AMC)',
          desc: 'Year-round peace of mind with scheduled preventive maintenance, priority breakdown calls, and filter coverage plans.',
        },
        {
          title: 'Water Softener Installation & Servicing',
          desc: 'Bathroom point and whole-home automated water softeners engineered for hard borewell water in Aurangabad.',
        },
        {
          title: 'Commercial & Industrial RO Plant Maintenance',
          desc: 'Servicing, CIP membrane cleaning, and AMC for 25–10,000 LPH RO plants, water coolers, DM plants & ETP/STP systems.',
        },
      ];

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
            <li className="text-gray-900 font-semibold">{t('navServices')}</li>
          </ol>
        </nav>

        <div className="text-center mb-14">
          <h1 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-5">
            {isHi
              ? 'औरंगाबाद, बिहार में संपूर्ण आरओ सर्विस एवं रिपेयर केंद्र'
              : 'Complete RO Repair, Filter Change & Water Purifier Services in Aurangabad, Bihar'}
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
            {isHi
              ? 'कैंट, एक्वागार्ड, लिवप्योर, प्यूरिट, ब्लू स्टार व सभी आरओ ब्रांड्स के लिए नज़दीकी शॉप और सेम-डे होम विजिट।'
              : 'Same-day doorstep RO technician and walk-in repair shop on Sinha College Road, Ramdiha — serving homes, shops, schools, hospitals & industries.'}
          </p>
        </div>

        {/* Core Services */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {coreServices.map((srv, idx) => (
            <div
              key={idx}
              className="bg-white rounded-xl border border-gray-200 p-7 shadow-sm hover:border-blue-400 transition"
            >
              <div className="w-11 h-11 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <Droplets className="w-6 h-6 text-blue-600" />
              </div>
              <h2 className="text-xl font-bold text-gray-900 mb-2">{srv.title}</h2>
              <p className="text-gray-600 text-sm leading-relaxed">{srv.desc}</p>
            </div>
          ))}
        </div>

        {/* 4-Step Transparent Service Process */}
        <section className="bg-white rounded-2xl border border-gray-200 p-8 md:p-10 mb-16 shadow-sm">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
              {isHi
                ? 'हमारी 4-चरणीय पारदर्शी आरओ सर्विस प्रक्रिया'
                : 'Our 4-Step Transparent RO Service Process'}
            </h2>
            <p className="text-gray-600">
              {isHi
                ? 'सही जांच, असली स्पेयर पार्ट्स और पूरी संतुष्टि।'
                : 'Honest diagnostics, genuine parts, and verified water purity on every call.'}
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((s) => (
              <div
                key={s.step}
                className="bg-gray-50 rounded-xl p-6 border border-gray-100"
              >
                <div className="text-2xl font-extrabold text-blue-600 mb-2">
                  {s.step}
                </div>
                <h3 className="font-bold text-gray-900 text-lg mb-2">{s.title}</h3>
                <p className="text-sm text-gray-600">{s.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Brands Serviced */}
        <section className="mb-16">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
              {isHi
                ? 'सभी प्रमुख आरओ ब्रांड्स की रिपेयर'
                : 'All RO Brands We Repair & Maintain'}
            </h2>
            <p className="text-gray-600">
              {isHi
                ? 'ब्रांडेड एवं कस्टम असेंबल्ड दोनों तरह के आरओ सिस्टम की पूरी सर्विस।'
                : 'Trained technicians for branded and custom-assembled RO purifiers.'}
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {BRANDS_SERVICED.map((brand) => (
              <div
                key={brand.slug}
                className="bg-white rounded-xl p-5 border border-gray-200 shadow-sm"
              >
                <h3 className="font-bold text-gray-900 mb-1.5 flex items-center">
                  <CheckCircle className="w-4 h-4 text-green-600 mr-2 flex-shrink-0" />
                  {brand.name}
                </h3>
                <p className="text-xs text-gray-600 leading-relaxed">
                  {isHi ? brand.specialtyHi : brand.specialtyEn}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Service Areas Strip */}
        <section className="bg-white rounded-2xl border border-gray-200 p-8 mb-12">
          <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
            <MapPin className="w-5 h-5 text-blue-600 mr-2" />
            {isHi
              ? 'औरंगाबाद जिले में आरओ तकनीशियन कवरेज'
              : 'Service Areas Across Aurangabad District, Bihar'}
          </h2>
          <div className="flex flex-wrap gap-2.5">
            {SERVICE_AREAS.map((area) => (
              <Link
                key={area.slug}
                href={`/service-areas/${area.slug}`}
                className="text-sm font-semibold bg-gray-100 hover:bg-blue-50 hover:text-blue-700 text-gray-800 px-4 py-2 rounded-lg border border-gray-200 transition"
              >
                {isHi ? area.nameHi : area.nameEn}
              </Link>
            ))}
          </div>
        </section>

        {/* Bottom CTA */}
        <div className="bg-blue-600 rounded-2xl p-8 md:p-12 text-center text-white shadow-xl">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            {isHi
              ? 'आज ही आरओ सर्विस या रिपेयर बुक करें'
              : 'Need an RO Technician Near You Today?'}
          </h2>
          <p className="text-blue-100 max-w-2xl mx-auto mb-8">
            {isHi
              ? 'सुबह 8 से शाम 8 बजे तक कॉल करें या हमारी रामडीहा शॉप पर आएं।'
              : 'Call us 7 days a week (8:00 AM – 8:00 PM) or book online for a fast visit.'}
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              href="/repair"
              className="inline-flex items-center justify-center bg-white text-blue-600 font-bold px-8 py-3.5 rounded-lg hover:bg-blue-50 transition"
            >
              <Wrench className="w-5 h-5 mr-2" />
              {t('btnBookRepair')}
            </Link>
            <a
              href={`tel:${BUSINESS_INFO.phoneRaw}`}
              className="inline-flex items-center justify-center bg-blue-700 border border-blue-400 text-white font-bold px-8 py-3.5 rounded-lg hover:bg-blue-800 transition"
            >
              <PhoneCall className="w-5 h-5 mr-2" />
              {t('btnCallNow')}
            </a>
            <a
              href={BUSINESS_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center bg-green-600 text-white font-bold px-8 py-3.5 rounded-lg hover:bg-green-700 transition"
            >
              <MessageCircle className="w-5 h-5 mr-2" />
              {t('btnWhatsapp')}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
