'use client';

import Link from 'next/link';
import {
  PhoneCall,
  MessageCircle,
  MapPin,
  Mail,
  Clock,
  Navigation,
} from 'lucide-react';
import ContactForm from '@/components/ContactForm';
import { useLanguage } from '@/context/LanguageContext';
import { BUSINESS_INFO, SERVICE_AREAS } from '@/data/seoData';

export default function ContactPageClient() {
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
            <li className="text-gray-900 font-semibold">{t('navContact')}</li>
          </ol>
        </nav>

        <div className="text-center mb-14">
          <h1 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-5">
            {isHi
              ? 'एंवायरोटेक एंटरप्राइजेज — आरओ रिपेयर शॉप, औरंगाबाद (बिहार)'
              : 'Contact Envirotec Enterprises — RO Repair Shop in Aurangabad, Bihar'}
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
            {t('contactHeroSub')}
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-md p-7 border border-gray-100 flex items-start">
              <div className="bg-blue-100 p-3 rounded-full mr-5 flex-shrink-0">
                <MapPin className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900 mb-2">
                  {t('addressHeader')}
                </h2>
                <p className="text-gray-700 mb-3">{t('addressVal')}</p>
                <a
                  href={BUSINESS_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-sm bg-blue-600 text-white px-4 py-2 rounded-md font-bold hover:bg-blue-700 transition"
                >
                  <Navigation className="w-4 h-4 mr-2" />
                  {isHi ? 'गूगल मैप पर रास्ता देखें' : 'Get Directions on Google Maps'}
                </a>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-md p-7 border border-gray-100 flex items-start">
              <div className="bg-blue-100 p-3 rounded-full mr-5 flex-shrink-0">
                <PhoneCall className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900 mb-2">
                  {t('phoneHeader')} &amp; WhatsApp
                </h2>
                <p className="text-gray-600 mb-1">
                  Primary:{' '}
                  <a
                    href={`tel:${BUSINESS_INFO.phoneRaw}`}
                    className="text-blue-600 font-bold hover:underline"
                  >
                    {BUSINESS_INFO.phoneDisplay}
                  </a>
                </p>
                <div className="mt-4">
                  <a
                    href={BUSINESS_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-sm bg-green-100 text-green-800 px-3.5 py-1.5 rounded-full font-bold hover:bg-green-200 transition"
                  >
                    <MessageCircle className="w-4 h-4 mr-2" /> {t('btnWhatsapp')}
                  </a>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-md p-7 border border-gray-100 flex items-start">
              <div className="bg-blue-100 p-3 rounded-full mr-5 flex-shrink-0">
                <Clock className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900 mb-2">
                  {t('hoursHeader')}
                </h2>
                <p className="text-gray-600">{t('hoursVal')}</p>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-md p-7 border border-gray-100 flex items-start">
              <div className="bg-blue-100 p-3 rounded-full mr-5 flex-shrink-0">
                <Mail className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900 mb-2">
                  {t('emailHeader')}
                </h2>
                <p className="text-gray-600">
                  <a
                    href={`mailto:${BUSINESS_INFO.email}`}
                    className="text-blue-600 hover:underline"
                  >
                    {BUSINESS_INFO.email}
                  </a>
                </p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              {t('navContact')}
            </h2>
            <ContactForm />
          </div>
        </div>

        {/* Google Map Embed + Service Area Links */}
        <div className="mt-12 grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 bg-white rounded-xl shadow-md border border-gray-200 overflow-hidden">
            <div className="p-4 border-b border-gray-100 flex items-center justify-between">
              <h2 className="font-bold text-gray-900">
                {isHi
                  ? 'सिन्हा कॉलेज रोड, रामडीहा शॉप लोकेशन मैप'
                  : 'Our Shop Location — Sinha College Road, Ramdiha, Aurangabad'}
              </h2>
              <a
                href={BUSINESS_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-semibold text-blue-600 hover:underline"
              >
                {isHi ? 'बड़ा मैप खोलें' : 'Open in Maps'}
              </a>
            </div>
            <iframe
              title="Envirotec Enterprises RO Repair Shop Location in Aurangabad Bihar"
              src={BUSINESS_INFO.googleMapsEmbedUrl}
              className="w-full h-80 border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          <div className="bg-white rounded-xl shadow-md border border-gray-200 p-6">
            <h2 className="font-bold text-gray-900 text-lg mb-3">
              {isHi
                ? 'औरंगाबाद जिले में हमारे सेवा क्षेत्र'
                : 'Doorstep Service Areas'}
            </h2>
            <p className="text-sm text-gray-600 mb-4">
              {isHi
                ? 'अपने क्षेत्र में सेम-डे आरओ सर्विस की जानकारी देखने के लिए चुनें:'
                : 'Select your locality for local RO technician coverage & water quality notes:'}
            </p>
            <div className="flex flex-wrap gap-2">
              {SERVICE_AREAS.map((area) => (
                <Link
                  key={area.slug}
                  href={`/service-areas/${area.slug}`}
                  className="text-xs font-semibold bg-gray-100 hover:bg-blue-50 hover:text-blue-700 text-gray-800 px-3 py-1.5 rounded-full border border-gray-200 transition"
                >
                  {isHi ? area.nameHi : area.nameEn}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
