export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || 'https://envirotecenterprises.online';

export const BUSINESS_INFO = {
  name: 'Envirotec Enterprises',
  legalName: 'Envirotec Enterprises',
  taglineEn: 'RO Repair Shop, Water Purifier Sales & Service Center in Aurangabad, Bihar',
  taglineHi: 'औरंगाबाद, बिहार में भरोसेमंद आरओ रिपेयर शॉप, वाटर प्यूरीफायर एवं सॉफ्टनर सर्विस सेंटर',
  phoneDisplay: '+91 98734 06777',
  phoneRaw: '+919873406777',
  phoneShort: '98734 06777',
  whatsappUrl:
    'https://wa.me/919873406777?text=Hi,%20I%20have%20an%20enquiry%20regarding%20RO%20service%20or%20repair',
  email: 'envirotecenterprises51@gmail.com',
  foundedYear: '2014',
  streetAddress: '29, Sinha College Road, near Devkriti Resort, Ramdiha',
  locality: 'Aurangabad',
  region: 'Bihar',
  postalCode: '824101',
  country: 'IN',
  fullAddressEn:
    '29, Sinha College Road, near Devkriti Resort, Ramdiha, Aurangabad, Bihar 824101',
  fullAddressHi:
    '29, सिन्हा कॉलेज रोड, देवकृति रिसॉर्ट के पास, रामडीहा, औरंगाबाद, बिहार 824101',
  geo: {
    latitude: 24.7521,
    longitude: 84.3742,
  },
  hoursEn: 'Monday – Sunday: 8:00 AM – 8:00 PM',
  hoursHi: 'सोमवार – रविवार: सुबह 8:00 बजे – शाम 8:00 बजे',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=29+Sinha+College+Road+near+Devkriti+Resort+Ramdiha+Aurangabad+Bihar+824101',
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=Sinha%20College%20Road%20Ramdiha%20Aurangabad%20Bihar%20824101&t=&z=14&ie=UTF8&iwloc=&output=embed',
} as const;

export interface BrandItem {
  name: string;
  slug: string;
  specialtyEn: string;
  specialtyHi: string;
}

export const BRANDS_SERVICED: BrandItem[] = [
  {
    name: 'Kent RO',
    slug: 'kent-ro',
    specialtyEn: 'Mineral RO, UV+UF, TDS Controller, Membrane & Booster Pump Service',
    specialtyHi: 'मिनरल आरओ, यूवी+यूएफ, टीडीएस कंट्रोलर, मेम्ब्रैन और बूस्टर पंप सर्विस',
  },
  {
    name: 'Aquaguard (Eureka Forbes)',
    slug: 'aquaguard',
    specialtyEn: 'Active Copper, Stainless Steel Tank, Biotron & Filter Cartridge Replacement',
    specialtyHi: 'एक्टिव कॉपर, स्टेनलेस स्टील टैंक और फिल्टर कार्ट्रिज रिप्लेसमेंट',
  },
  {
    name: 'Livpure',
    slug: 'livpure',
    specialtyEn: 'Pep Pro, Glo Star, Smart RO Filter Change & SMPS/Pump Repair',
    specialtyHi: 'पेप प्रो, ग्लो स्टार, स्मार्ट आरओ फिल्टर चेंज और पंप रिपेयर',
  },
  {
    name: 'Pureit (HUL)',
    slug: 'pureit',
    specialtyEn: 'Eco Water Saver, Copper+ RO, Vital Series & Membrane Service',
    specialtyHi: 'इको वाटर सेवर, कॉपर+ आरओ और मेम्ब्रैन सर्विस',
  },
  {
    name: 'Blue Star',
    slug: 'blue-star',
    specialtyEn: 'Home RO+UV Purifiers & Commercial Water Cooler with In-Built RO',
    specialtyHi: 'होम आरओ+यूवी प्यूरीफायर एवं कमर्शियल वाटर कूलर सर्विस',
  },
  {
    name: 'AO Smith',
    slug: 'ao-smith',
    specialtyEn: 'Z8/Z9 Hot & Normal RO, Under-Sink RO & Genuine Inline Filters',
    specialtyHi: 'हॉट एंड नॉर्मल आरओ, अंडर-सिंक आरओ और इनलाइन फिल्टर सर्विस',
  },
  {
    name: 'Havells & LG',
    slug: 'havells-lg',
    specialtyEn: 'Alkaline RO, Stainless Tank Purifiers & Annual Maintenance (AMC)',
    specialtyHi: 'एल्केलाइन आरओ, स्टेनलेस टैंक प्यूरीफायर और एएमसी',
  },
  {
    name: 'AquaX, OLIX, Thunderwell & Custom RO',
    slug: 'custom-assembled-ro',
    specialtyEn: 'Sales, Installation, Genuine Spares & Full Servicing for All Assembled ROs',
    specialtyHi: 'सभी असेंबल्ड और कस्टम आरओ की बिक्री, इंस्टॉलेशन और रिपेयर',
  },
];

export interface ServiceArea {
  slug: string;
  nameEn: string;
  nameHi: string;
  pinCodes: string[];
  distanceFromShop: string;
  responseTimeEn: string;
  responseTimeHi: string;
  landmarksEn: string[];
  landmarksHi: string[];
  waterProfileEn: string;
  waterProfileHi: string;
  headlineEn: string;
  headlineHi: string;
  descriptionEn: string;
  descriptionHi: string;
  recommendedServicesEn: string[];
  recommendedServicesHi: string[];
  faqEn: { q: string; a: string }[];
  faqHi: { q: string; a: string }[];
}

export const SERVICE_AREAS: ServiceArea[] = [
  {
    slug: 'aurangabad-town',
    nameEn: 'Aurangabad Town & City',
    nameHi: 'औरंगाबाद शहर एवं मुख्य क्षेत्र',
    pinCodes: ['824101'],
    distanceFromShop: '0–6 km (Main City Coverage)',
    responseTimeEn: '1–2 hours same-day doorstep visit',
    responseTimeHi: '1–2 घंटे में सेम-डे होम विजिट',
    landmarksEn: [
      'Ramesh Chowk',
      'Sinha College Road',
      'Ramdiha',
      'Maharajganj Road',
      'GT Road (NH-19)',
      'Club Road',
      'Karma Road',
      'Satyendra Nagar',
      'Shahpur',
      'Nawadih',
      'Jasoiya More',
      'Tikri Road',
    ],
    landmarksHi: [
      'रमेश चौक',
      'सिन्हा कॉलेज रोड',
      'रामडीहा',
      'महाराजगंज रोड',
      'जीटी रोड (NH-19)',
      'क्लब रोड',
      'करमा रोड',
      'सत्येंद्र नगर',
      'शाहपुर',
      'नवाडीह',
      'जसोइया मोड़',
      'टिकरी रोड',
    ],
    waterProfileEn:
      'Aurangabad town households primarily rely on borewell and municipal supply where TDS levels frequently range from 350 to 900+ PPM with noticeable calcium/magnesium hardness, causing scaling in taps, geysers, and RO membranes.',
    waterProfileHi:
      'औरंगाबाद शहर के घरों में मुख्य रूप से बोरवेल और म्यूनिसिपल पानी आता है, जहाँ TDS अक्सर 350 से 900+ PPM रहता है। खारेपन के कारण नल, गीजर और आरओ मेम्ब्रैन जल्दी चोक होते हैं।',
    headlineEn: 'RO Repair Shop & Same-Day Water Purifier Service in Aurangabad, Bihar',
    headlineHi: 'औरंगाबाद, बिहार में आरओ रिपेयर शॉप एवं सेम-डे वाटर प्यूरीफायर सर्विस',
    descriptionEn:
      'Looking for an RO repair shop near me or RO service in Aurangabad, Bihar? Visit Envirotec Enterprises at 29, Sinha College Road, Ramdiha or book a same-day technician to your home anywhere in Aurangabad city.',
    descriptionHi:
      'क्या आप औरंगाबाद, बिहार में नजदीकी आरओ रिपेयर शॉप या होम सर्विस खोज रहे हैं? सिन्हा कॉलेज रोड, रामडीहा स्थित हमारे शॉप पर आएं या पूरे औरंगाबाद शहर में सेम-डे तकनीशियन बुलाएं।',
    recommendedServicesEn: [
      'Same-day RO repair, leakage & low water flow fix',
      'Complete RO filter kit & high-TDS membrane replacement',
      'New Alkaline RO + Copper purifier installation & shifting',
      'Bathroom & whole-home water softener for borewell hardness',
      'Free digital TDS & water hardness testing with every visit',
    ],
    recommendedServicesHi: [
      'सेम-डे आरओ रिपेयर, लीकेज और कम पानी आने की समस्या का समाधान',
      'फुल आरओ फिल्टर किट एवं हाई-टीडीएस मेम्ब्रैन रिप्लेसमेंट',
      'नया एल्केलाइन आरओ इंस्टॉलेशन और शिफ्टिंग',
      'बोरवेल के खारे पानी के लिए वाटर सॉफ्टनर',
      'हर विजिट के साथ फ्री डिजिटल टीडीएस चेकिंग',
    ],
    faqEn: [
      {
        q: 'Where is your RO repair shop located in Aurangabad, Bihar?',
        a: 'Our workshop and showroom is at 29, Sinha College Road, near Devkriti Resort, Ramdiha, Aurangabad, Bihar 824101. You can walk in daily from 8:00 AM to 8:00 PM or call +91 98734 06777 for doorstep service.',
      },
      {
        q: 'How fast can an RO technician reach Ramesh Chowk, GT Road, or Satyendra Nagar?',
        a: 'Within Aurangabad town limits (Ramesh Chowk, Sinha College Road, GT Road, Club Road, Karma Road, Satyendra Nagar, Shahpur, Nawadih), our technician typically reaches within 1 to 2 hours.',
      },
    ],
    faqHi: [
      {
        q: 'औरंगाबाद में आपकी आरओ रिपेयर शॉप कहाँ स्थित है?',
        a: 'हमारी शॉप 29, सिन्हा कॉलेज रोड, देवकृति रिसॉर्ट के पास, रामडीहा, औरंगाबाद, बिहार 824101 में है। आप सुबह 8 से शाम 8 बजे तक आ सकते हैं या +91 98734 06777 पर कॉल कर सकते हैं।',
      },
      {
        q: 'औरंगाबाद शहर में तकनीशियन कितनी देर में पहुँचते हैं?',
        a: 'रमेश चौक, सिन्हा कॉलेज रोड, जीटी रोड, क्लब रोड, करमा रोड, सत्येंद्र नगर और शाहपुर में हमारे तकनीशियन आमतौर पर 1 से 2 घंटे में पहुँच जाते हैं।',
      },
    ],
  },
  {
    slug: 'sinha-college-road-ramdiha',
    nameEn: 'Sinha College Road & Ramdiha',
    nameHi: 'सिन्हा कॉलेज रोड एवं रामडीहा',
    pinCodes: ['824101'],
    distanceFromShop: '0–2 km (Workshop & Showroom Hub)',
    responseTimeEn: '30–60 minutes express visit or walk-in shop',
    responseTimeHi: '30–60 मिनट में एक्सप्रेस विजिट या शॉप पर सीधी सेवा',
    landmarksEn: [
      'Near Devkriti Resort',
      'Sinha College Gate',
      'Ramdiha More',
      'Anugrah Narayan Road',
      'New Area Ramdiha',
    ],
    landmarksHi: [
      'देवकृति रिसॉर्ट के पास',
      'सिन्हा कॉलेज गेट',
      'रामडीहा मोड़',
      'अनुग्रह नारायण रोड',
      'न्यू एरिया रामडीहा',
    ],
    waterProfileEn:
      'Residential colonies around Sinha College Road and Ramdiha predominantly use deep borewell water with high hardness and iron/mineral deposits, making regular sediment/carbon changes and water softeners essential.',
    waterProfileHi:
      'सिन्हा कॉलेज रोड और रामडीहा के आसपास ज्यादातर घरों में डीप बोरवेल का पानी इस्तेमाल होता है, जिसमें खारापन अधिक होता है। नियमित फिल्टर बदलाव और सॉफ्टनर यहाँ बेहद उपयोगी हैं।',
    headlineEn: 'Walk-In RO Repair Shop on Sinha College Road, Ramdiha, Aurangabad',
    headlineHi: 'सिन्हा कॉलेज रोड, रामडीहा (औरंगाबाद) में आरओ रिपेयर शॉप एवं सर्विस',
    descriptionEn:
      'Envirotec Enterprises is right in your neighbourhood at 29, Sinha College Road, near Devkriti Resort, Ramdiha. Walk in with your RO purifier or booster pump, or get an express 30–60 minute technician visit at home.',
    descriptionHi:
      'एंवायरोटेक एंटरप्राइजेज आपके ही इलाके 29, सिन्हा कॉलेज रोड, देवकृति रिसॉर्ट के पास, रामडीहा में स्थित है। शॉप पर आएं या 30–60 मिनट में होम सर्विस पाएं।',
    recommendedServicesEn: [
      'Walk-in RO booster pump, SMPS adapter & membrane testing at our shop',
      '30–60 minute express home service in Ramdiha & Sinha College area',
      'Whole-house & bathroom water softener installation for hard borewell water',
      'Annual Maintenance Contract (AMC) for homes, hostels & coaching centres',
    ],
    recommendedServicesHi: [
      'शॉप पर बूस्टर पंप, एडेप्टर और मेम्ब्रैन की तुरंत जांच व रिपेयर',
      'रामडीहा और सिन्हा कॉलेज क्षेत्र में 30–60 मिनट में एक्सप्रेस होम सर्विस',
      'खारे पानी के लिए बाथरूम और पूरे घर का वाटर सॉफ्टनर',
      'हॉस्टल, कोचिंग और घरों के लिए एनुअल मेंटेनेंस कॉन्ट्रैक्ट (AMC)',
    ],
    faqEn: [
      {
        q: 'Can I drop off my RO purifier or pump at your Ramdiha shop for quick repair?',
        a: 'Yes! Visit us at 29, Sinha College Road, near Devkriti Resort, Ramdiha. Walk-in diagnosis and spare part replacements are handled promptly while you wait.',
      },
    ],
    faqHi: [
      {
        q: 'क्या मैं अपना आरओ या पंप सीधे रामडीहा शॉप पर लाकर ठीक करवा सकता हूँ?',
        a: 'जी हाँ! आप 29, सिन्हा कॉलेज रोड, देवकृति रिसॉर्ट के पास हमारी शॉप पर ला सकते हैं, जहाँ तुरंत जांच और रिपेयर की जाती है।',
      },
    ],
  },
  {
    slug: 'daudnagar',
    nameEn: 'Daudnagar',
    nameHi: 'दाउदनगर',
    pinCodes: ['824113', '824143'],
    distanceFromShop: '~38 km from Aurangabad Hub',
    responseTimeEn: 'Same-day scheduled technician visit',
    responseTimeHi: 'सेम-डे शेड्यूल्ड तकनीशियन विजिट',
    landmarksEn: [
      'Daudnagar Main Market',
      'Bhakharua More',
      'Old Town Daudnagar',
      'Patna-Aurangabad NH-139 Belt',
      'Kaler Road',
    ],
    landmarksHi: [
      'दाउदनगर मुख्य बाजार',
      'भखरुआ मोड़',
      'पुराना शहर दाउदनगर',
      'पटना-औरंगाबाद NH-139',
      'कलेर रोड',
    ],
    waterProfileEn:
      'Along the Sone river plain in Daudnagar and Bhakharua More, groundwater TDS fluctuates seasonally with dissolved salts and fine silt—requiring pre-sediment spun filters and genuine high-rejection RO membranes.',
    waterProfileHi:
      'दाउदनगर और भखरुआ मोड़ के इलाकों में मौसम के अनुसार भूजल का टीडीएस और रेत/सिल्ट बदलता है, जिसके लिए प्री-सेडीमेंट फिल्टर और उच्च गुणवत्ता वाली आरओ मेम्ब्रैन जरूरी होती है।',
    headlineEn: 'RO Service, Repair & Water Softener Installation in Daudnagar, Bihar',
    headlineHi: 'दाउदनगर, बिहार में आरओ सर्विस, रिपेयर एवं वाटर सॉफ्टनर इंस्टॉलेशन',
    descriptionEn:
      'Searching for RO repair or water purifier service near Daudnagar or Bhakharua More? Envirotec Enterprises sends trained technicians with genuine Kent, Aquaguard, Livpure & universal spares directly to Daudnagar.',
    descriptionHi:
      'दाउदनगर या भखरुआ मोड़ में आरओ रिपेयर या वाटर प्यूरीफायर सर्विस चाहिए? एंवायरोटेक एंटरप्राइजेज दाउदनगर में सभी ब्रांड्स के ओरिजिनल पार्ट्स के साथ होम सर्विस देता है।',
    recommendedServicesEn: [
      'All-brand RO servicing & complete filter kit change in Daudnagar',
      'Pre-filter housing & spun candle installation to protect membranes from silt',
      'Commercial RO plants & stainless steel water coolers for schools & clinics',
      'New Alkaline & Mineral RO purifier sales with free installation',
    ],
    recommendedServicesHi: [
      'दाउदनगर में सभी ब्रांड्स की आरओ सर्विसिंग और फिल्टर किट बदलाव',
      'मेम्ब्रैन को रेत/सिल्ट से बचाने के लिए प्री-फिल्टर इंस्टॉलेशन',
      'स्कूल, क्लिनिक और दुकानों के लिए कमर्शियल आरओ और वाटर कूलर',
      'नए एल्केलाइन आरओ की बिक्री और फ्री इंस्टॉलेशन',
    ],
    faqEn: [
      {
        q: 'Do you provide doorstep RO repair in Daudnagar and Bhakharua More?',
        a: 'Yes, we cover Daudnagar town, Bhakharua More, and nearby localities along NH-139. Call +91 98734 06777 to book a same-day or next-morning slot.',
      },
    ],
    faqHi: [
      {
        q: 'क्या दाउदनगर और भखरुआ मोड़ में होम विजिट उपलब्ध है?',
        a: 'जी हाँ, दाउदनगर शहर, भखरुआ मोड़ और NH-139 के आसपास होम सर्विस उपलब्ध है। बुकिंग के लिए +91 98734 06777 पर कॉल करें।',
      },
    ],
  },
  {
    slug: 'rafiganj',
    nameEn: 'Rafiganj',
    nameHi: 'रफीगंज',
    pinCodes: ['824125'],
    distanceFromShop: '~30 km from Aurangabad Hub',
    responseTimeEn: 'Same-day technician dispatch',
    responseTimeHi: 'सेम-डे तकनीशियन विजिट',
    landmarksEn: [
      'Rafiganj Station Road',
      'Maharajganj Bazaar',
      'Goh Road Rafiganj',
      'Block Office Area',
    ],
    landmarksHi: [
      'रफीगंज स्टेशन रोड',
      'महाराजगंज बाजार',
      'गोह रोड रफीगंज',
      'प्रखंड कार्यालय क्षेत्र',
    ],
    waterProfileEn:
      'Many homes and shops near Rafiganj Station Road and surrounding villages face high TDS borewell water and voltage fluctuations that frequently affect RO SMPS adapters and booster pumps.',
    waterProfileHi:
      'रफीगंज स्टेशन रोड और आसपास के क्षेत्रों में बोरवेल के पानी में अधिक TDS और वोल्टेज उतार-चढ़ाव के कारण आरओ एडेप्टर और बूस्टर पंप की समस्या आम है।',
    headlineEn: 'RO Repair & Water Purifier Service in Rafiganj, Aurangabad',
    headlineHi: 'रफीगंज, औरंगाबाद में आरओ रिपेयर एवं वाटर प्यूरीफायर सर्विस',
    descriptionEn:
      'Fast doorstep RO service, booster pump repair, SMPS replacement, and new water purifier installation in Rafiganj. Servicing Kent, Aquaguard, Livpure, Pureit, and custom RO machines.',
    descriptionHi:
      'रफीगंज में तेज़ होम आरओ सर्विस, बूस्टर पंप रिपेयर, एडेप्टर बदलाव और नए प्यूरीफायर इंस्टॉलेशन के लिए कॉल करें। सभी ब्रांड्स की सर्विस उपलब्ध।',
    recommendedServicesEn: [
      'RO pump, SMPS adapter & solenoid valve repair in Rafiganj',
      'High-TDS RO membrane & inline sediment/carbon filter replacement',
      'Whole-home and bathroom water softeners for borewell scaling',
      'Commercial RO & cold water dispensers for Rafiganj market establishments',
    ],
    recommendedServicesHi: [
      'रफीगंज में आरओ पंप, एडेप्टर और सोलेनोइड वाल्व रिपेयर',
      'हाई-टीडीएस आरओ मेम्ब्रैन और इनलाइन फिल्टर बदलाव',
      'खारे पानी के लिए बाथरूम और पूरे घर का वाटर सॉफ्टनर',
      'बाजार और संस्थानों के लिए कमर्शियल आरओ एवं डिस्पेंसर',
    ],
    faqEn: [
      {
        q: 'Which RO brands do you repair in Rafiganj?',
        a: 'Our technicians carry universal and brand-compatible parts for Kent, Aquaguard, Livpure, Pureit, Blue Star, AquaX, OLIX, and assembled RO purifiers.',
      },
    ],
    faqHi: [
      {
        q: 'रफीगंज में आप किन-किन आरओ ब्रांड्स की रिपेयर करते हैं?',
        a: 'हम कैंट, एक्वागार्ड, लिवप्योर, प्यूरिट, ब्लू स्टार, AquaX, OLIX और सभी असेंबल्ड आरओ की रिपेयर करते हैं।',
      },
    ],
  },
  {
    slug: 'nabinagar',
    nameEn: 'Nabinagar',
    nameHi: 'नवीनगर',
    pinCodes: ['824301', '824303'],
    distanceFromShop: '~32 km from Aurangabad Hub',
    responseTimeEn: 'Same-day / scheduled doorstep service',
    responseTimeHi: 'सेम-डे / शेड्यूल्ड होम सर्विस',
    landmarksEn: [
      'Nabinagar Main Market',
      'Nabinagar Road Station',
      'BRBCL / NPGC Township Belt',
      'Tandwa Road',
    ],
    landmarksHi: [
      'नवीनगर मुख्य बाजार',
      'नवीनगर रोड स्टेशन',
      'BRBCL / NPGC टाउनशिप क्षेत्र',
      'टंडवा रोड',
    ],
    waterProfileEn:
      'Nabinagar and nearby township residential colonies require consistent RO+UV+Alkaline purification and reliable AMC maintenance for both households and institutional buildings.',
    waterProfileHi:
      'नवीनगर और आसपास के टाउनशिप व आवासीय क्षेत्रों में घरों और संस्थानों के लिए नियमित आरओ+यूवी+एल्केलाइन प्यूरीफिकेशन और भरोसेमंद AMC सेवा की आवश्यकता रहती है।',
    headlineEn: 'RO Service, AMC & Commercial Water Solutions in Nabinagar, Aurangabad',
    headlineHi: 'नवीनगर, औरंगाबाद में आरओ सर्विस, एएमसी एवं कमर्शियल वाटर सॉल्यूशंस',
    descriptionEn:
      'Trusted RO repair, filter change, Alkaline RO installation, and commercial water cooler / RO plant service in Nabinagar & nearby townships. Genuine spare parts and TDS check included.',
    descriptionHi:
      'नवीनगर और आसपास के टाउनशिप में विश्वसनीय आरओ रिपेयर, फिल्टर चेंज, एल्केलाइन आरओ और कमर्शियल वाटर कूलर सर्विस।',
    recommendedServicesEn: [
      'Home RO repair, AMC & alkaline cartridge upgrade in Nabinagar',
      'Commercial RO plants & water coolers for offices, schools & contractors',
      'Water softeners for borewell hard water protection',
      'Shifting / re-installation for quarters and residences',
    ],
    recommendedServicesHi: [
      'नवीनगर में होम आरओ रिपेयर, एएमसी और एल्केलाइन अपग्रेड',
      'ऑफिस, स्कूल और संस्थानों के लिए कमर्शियल आरओ एवं वाटर कूलर',
      'हार्ड वाटर से बचाव के लिए वाटर सॉफ्टनर',
      'क्वार्टर और घरों के लिए आरओ अनइंस्टॉलेशन व री-इंस्टॉलेशन',
    ],
    faqEn: [
      {
        q: 'Do you offer AMC and commercial RO maintenance in Nabinagar?',
        a: 'Yes, we provide both residential AMC plans and commercial RO plant / water cooler servicing across Nabinagar and nearby areas.',
      },
    ],
    faqHi: [
      {
        q: 'क्या नवीनगर में एएमसी और कमर्शियल आरओ सर्विस उपलब्ध है?',
        a: 'जी हाँ, हम नवीनगर में घरेलू एएमसी प्लान के साथ-साथ कमर्शियल आरओ प्लांट और वाटर कूलर की सर्विस भी देते हैं।',
      },
    ],
  },
  {
    slug: 'obra',
    nameEn: 'Obra',
    nameHi: 'ओबरा',
    pinCodes: ['824124'],
    distanceFromShop: '~20 km from Aurangabad Hub',
    responseTimeEn: '2–3 hours fast visit via NH-139',
    responseTimeHi: 'NH-139 द्वारा 2–3 घंटे में त्वरित विजिट',
    landmarksEn: [
      'Obra Main Market',
      'NH-139 Patna Road',
      'Khudwan Road',
      'Kara / Obra Block Area',
    ],
    landmarksHi: [
      'ओबरा मुख्य बाजार',
      'NH-139 पटना रोड',
      'खुदवां रोड',
      'ओबरा प्रखंड क्षेत्र',
    ],
    waterProfileEn:
      'Just 20 km north of our Aurangabad workshop along NH-139, Obra receives fast technician visits. Local borewell water often shows elevated hardness, making regular RO servicing and bathroom softeners popular.',
    waterProfileHi:
      'औरंगाबाद शॉप से NH-139 पर मात्र 20 किमी दूर स्थित ओबरा में हमारी टीम बहुत तेज़ी से पहुँचती है। यहाँ के बोरवेल पानी में खारापन होने से आरओ और वाटर सॉफ्टनर की काफी मांग है।',
    headlineEn: 'Fast RO Repair & Water Softener Service in Obra, Aurangabad Bihar',
    headlineHi: 'ओबरा (औरंगाबाद, बिहार) में तेज़ आरओ रिपेयर एवं वाटर सॉफ्टनर सर्विस',
    descriptionEn:
      'Quick 2–3 hour RO technician visit in Obra along NH-139. Filter replacement, membrane change, new RO purifier sales, and water softeners by Envirotec Enterprises.',
    descriptionHi:
      'ओबरा और NH-139 क्षेत्र में 2–3 घंटे में आरओ तकनीशियन विजिट। फिल्टर चेंज, मेम्ब्रैन रिप्लेसमेंट और नए आरओ के लिए संपर्क करें।',
    recommendedServicesEn: [
      'Same-day RO repair & filter replacement in Obra market & nearby villages',
      'Water softener installation for hard borewell water & white tap stains',
      'New RO + UV + Alkaline purifiers with warranty & installation',
    ],
    recommendedServicesHi: [
      'ओबरा बाजार व आसपास के गांवों में सेम-डे आरओ रिपेयर और फिल्टर बदलाव',
      'नल व टाइल्स पर सफेद दाग रोकने के लिए वाटर सॉफ्टनर इंस्टॉलेशन',
      'वारंटी और इंस्टॉलेशन के साथ नए आरओ+यूवी+एल्केलाइन प्यूरीफायर',
    ],
    faqEn: [
      {
        q: 'How quickly can you reach Obra for an urgent RO repair?',
        a: 'Obra is directly connected to our Sinha College Road shop via NH-139 (~20 km), so our technician usually reaches within 2 to 3 hours.',
      },
    ],
    faqHi: [
      {
        q: 'ओबरा में अर्जेंट आरओ रिपेयर के लिए तकनीशियन कितनी देर में आते हैं?',
        a: 'ओबरा हमारे सिन्हा कॉलेज रोड शॉप से NH-139 द्वारा मात्र ~20 किमी दूर है, इसलिए हमारे तकनीशियन 2–3 घंटे में पहुँच जाते हैं।',
      },
    ],
  },
  {
    slug: 'goh',
    nameEn: 'Goh',
    nameHi: 'गोह',
    pinCodes: ['824203'],
    distanceFromShop: '~45 km from Aurangabad Hub',
    responseTimeEn: 'Scheduled same-day / next-day visit',
    responseTimeHi: 'शेड्यूल्ड सेम-डे / अगले दिन विजिट',
    landmarksEn: ['Goh Main Market', 'Goh-Daudnagar Road', 'Goh Block Chowk'],
    landmarksHi: ['गोह मुख्य बाजार', 'गोह-दाउदनगर रोड', 'गोह प्रखंड चौक'],
    waterProfileEn:
      'Goh block households and schools frequently deal with borewell sediment and mineral scaling—timely filter replacement keeps drinking water safe and prevents costly booster pump burnouts.',
    waterProfileHi:
      'गोह प्रखंड के घरों और स्कूलों में बोरवेल के पानी की गंदगी और खारेपन से बचाने के लिए समय पर फिल्टर और मेम्ब्रैन बदलवाना आवश्यक है।',
    headlineEn: 'RO Repair, Filter Change & Purifier Sales in Goh, Aurangabad Bihar',
    headlineHi: 'गोह (औरंगाबाद, बिहार) में आरओ रिपेयर, फिल्टर चेंज एवं बिक्री',
    descriptionEn:
      'Reliable RO repair service, original filter kits, commercial RO plants, and new water purifiers in Goh block, Aurangabad district.',
    descriptionHi:
      'गोह प्रखंड में भरोसेमंद आरओ रिपेयर, ओरिजिनल फिल्टर किट और नए वाटर प्यूरीफायर के लिए एंवायरोटेक एंटरप्राइजेज से जुड़ें।',
    recommendedServicesEn: [
      'Complete RO servicing, membrane & pump replacement in Goh',
      'Commercial RO & water coolers for schools & healthcare centres',
      'New domestic RO purifiers with home delivery & installation',
    ],
    recommendedServicesHi: [
      'गोह में संपूर्ण आरओ सर्विसिंग, मेम्ब्रैन और पंप रिप्लेसमेंट',
      'स्कूलों और स्वास्थ्य केंद्रों के लिए कमर्शियल आरओ एवं वाटर कूलर',
      'होम डिलीवरी व इंस्टॉलेशन के साथ नए घरेलू आरओ प्यूरीफायर',
    ],
    faqEn: [
      {
        q: 'Can I book an RO filter change or new RO installation in Goh?',
        a: 'Yes! Call +91 98734 06777 or message on WhatsApp with your location in Goh and we will schedule a trained technician visit.',
      },
    ],
    faqHi: [
      {
        q: 'क्या गोह में आरओ फिल्टर चेंज या नया आरओ लगवाया जा सकता है?',
        a: 'जी हाँ! +91 98734 06777 पर कॉल या व्हाट्सएप करें, हमारे तकनीशियन आपके घर आकर सेवा देंगे।',
      },
    ],
  },
  {
    slug: 'deo',
    nameEn: 'Deo',
    nameHi: 'देव',
    pinCodes: ['824202'],
    distanceFromShop: '~18 km from Aurangabad Hub',
    responseTimeEn: '2–3 hours fast doorstep visit',
    responseTimeHi: '2–3 घंटे में त्वरित होम विजिट',
    landmarksEn: ['Deo Surya Mandir Area', 'Deo Main Market', 'Deo-Aurangabad Road'],
    landmarksHi: ['देव सूर्य मंदिर क्षेत्र', 'देव मुख्य बाजार', 'देव-औरंगाबाद रोड'],
    waterProfileEn:
      'Located ~18 km from Aurangabad, Deo homes, guest houses, and dharamshalas need dependable RO purifiers and high-capacity water coolers—especially during Chhath Puja and peak pilgrim seasons.',
    waterProfileHi:
      'औरंगाबाद से लगभग 18 किमी दूर देव में घरों, गेस्ट हाउस और धर्मशालाओं के लिए भरोसेमंद आरओ और वाटर कूलर की नियमित सर्विस बेहद जरूरी होती है।',
    headlineEn: 'RO Service, Repair & Water Cooler Solutions in Deo, Aurangabad Bihar',
    headlineHi: 'देव (औरंगाबाद, बिहार) में आरओ सर्विस, रिपेयर एवं वाटर कूलर सेवा',
    descriptionEn:
      'Fast 2–3 hour RO repair, filter change, water cooler maintenance, and new purifier installation in Deo and Deo Surya Mandir area.',
    descriptionHi:
      'देव और देव सूर्य मंदिर क्षेत्र में 2–3 घंटे में आरओ रिपेयर, फिल्टर चेंज, वाटर कूलर मेंटेनेंस और नया प्यूरीफायर इंस्टॉलेशन।',
    recommendedServicesEn: [
      'Same-day domestic RO repair & filter kit change in Deo',
      'Stainless steel water coolers & commercial RO for dharamshalas & hotels',
      'Water softeners & pre-filters for borewell water',
    ],
    recommendedServicesHi: [
      'देव में सेम-डे घरेलू आरओ रिपेयर और फिल्टर किट बदलाव',
      'धर्मशालाओं और होटलों के लिए वाटर कूलर व कमर्शियल आरओ',
      'बोरवेल पानी के लिए वाटर सॉफ्टनर एवं प्री-फिल्टर',
    ],
    faqEn: [
      {
        q: 'Do you service commercial water coolers and RO systems in Deo?',
        a: 'Yes, we service and install both home RO purifiers and commercial water coolers with in-built RO across Deo.',
      },
    ],
    faqHi: [
      {
        q: 'क्या आप देव में वाटर कूलर और कमर्शियल आरओ की सर्विस करते हैं?',
        a: 'जी हाँ, देव में घरेलू आरओ के साथ-साथ इन-बिल्ट आरओ वाले वाटर कूलर की सर्विस व इंस्टॉलेशन दोनों उपलब्ध हैं।',
      },
    ],
  },
  {
    slug: 'barun',
    nameEn: 'Barun',
    nameHi: 'बारुण',
    pinCodes: ['824112'],
    distanceFromShop: '~16 km from Aurangabad Hub via GT Road',
    responseTimeEn: '1.5–2.5 hours fast visit via GT Road (NH-19)',
    responseTimeHi: 'जीटी रोड (NH-19) द्वारा 1.5–2.5 घंटे में विजिट',
    landmarksEn: ['Barun Chowk', 'GT Road (NH-19)', 'Sone Nagar Junction Area', 'Barun Bazaar'],
    landmarksHi: ['बारुण चौक', 'जीटी रोड (NH-19)', 'सोन नगर जंक्शन क्षेत्र', 'बारुण बाजार'],
    waterProfileEn:
      'Along GT Road and the Sone river corridor in Barun & Sone Nagar, residential homes, highway dhabas, and commercial units need heavy-duty sediment pre-filtration, RO servicing, and commercial RO plants.',
    waterProfileHi:
      'जीटी रोड और सोन नगर कॉरिडोर के पास बारुण में घरों, होटलों और व्यावसायिक इकाइयों को हैवी-ड्यूटी प्री-फिल्टर, आरओ सर्विस और कमर्शियल आरओ प्लांट की आवश्यकता रहती है।',
    headlineEn: 'RO Repair, Commercial RO & Softener Service in Barun, Aurangabad',
    headlineHi: 'बारुण (औरंगाबाद) में आरओ रिपेयर, कमर्शियल आरओ एवं सॉफ्टनर सर्विस',
    descriptionEn:
      'Rapid RO repair & commercial water treatment service in Barun and Sone Nagar along NH-19. Same-day technician support from Envirotec Enterprises, Aurangabad.',
    descriptionHi:
      'बारुण और सोन नगर (NH-19) में त्वरित आरओ रिपेयर और कमर्शियल वाटर ट्रीटमेंट सर्विस। एंवायरोटेक एंटरप्राइजेज द्वारा सेम-डे सहायता।',
    recommendedServicesEn: [
      'Fast home RO service & membrane replacement in Barun & Sone Nagar',
      'Commercial RO plants (25–1000 LPH) for highway hotels, dhabas & factories',
      'Bag filters & water softeners for high-turbidity / hard borewell water',
    ],
    recommendedServicesHi: [
      'बारुण और सोन नगर में तेज़ होम आरओ सर्विस व मेम्ब्रैन बदलाव',
      'हाईवे होटलों, ढाबों व फैक्ट्रियों के लिए कमर्शियल आरओ प्लांट',
      'खारे व मटमैले पानी के लिए बैग फिल्टर और वाटर सॉफ्टनर',
    ],
    faqEn: [
      {
        q: 'How fast is RO repair service available in Barun?',
        a: 'Barun is ~16 km from our Aurangabad workshop via NH-19, allowing our technicians to reach within 1.5 to 2.5 hours.',
      },
    ],
    faqHi: [
      {
        q: 'बारुण में आरओ रिपेयर सर्विस कितनी जल्दी मिल जाती है?',
        a: 'बारुण जीटी रोड (NH-19) से मात्र ~16 किमी दूर है, इसलिए हमारे तकनीशियन 1.5 से 2.5 घंटे में पहुँच जाते हैं।',
      },
    ],
  },
  {
    slug: 'madanpur',
    nameEn: 'Madanpur',
    nameHi: 'मदनपुर',
    pinCodes: ['824208'],
    distanceFromShop: '~22 km from Aurangabad Hub via GT Road',
    responseTimeEn: '2–3 hours fast visit along GT Road',
    responseTimeHi: 'जीटी रोड द्वारा 2–3 घंटे में त्वरित विजिट',
    landmarksEn: ['Madanpur Bazaar', 'Umga Temple Road', 'NH-19 GT Road Belt'],
    landmarksHi: ['मदनपुर बाजार', 'उमगा मंदिर रोड', 'NH-19 जीटी रोड क्षेत्र'],
    waterProfileEn:
      'Madanpur and the Umga belt have rocky/borewell aquifers with elevated TDS and hardness—proper RO TDS adjustment and scale-prevention softeners keep drinking water healthy and appliances scale-free.',
    waterProfileHi:
      'मदनपुर और उमगा क्षेत्र के बोरवेल पानी में अधिक TDS और कठोरता पाई जाती है, जिसके लिए सही टीडीएस सेटिंग वाला आरओ और वाटर सॉफ्टनर जरूरी है।',
    headlineEn: 'RO Service, Repair & Water Purifier Dealer in Madanpur, Aurangabad',
    headlineHi: 'मदनपुर (औरंगाबाद) में आरओ सर्विस, रिपेयर एवं वाटर प्यूरीफायर डीलर',
    descriptionEn:
      'Book same-day RO repair, filter change, or new Alkaline RO installation in Madanpur along NH-19. Genuine spares for all major water purifier brands.',
    descriptionHi:
      'मदनपुर और NH-19 क्षेत्र में सेम-डे आरओ रिपेयर, फिल्टर चेंज या नया एल्केलाइन आरओ इंस्टॉलेशन बुक करें।',
    recommendedServicesEn: [
      'Doorstep RO repair & genuine filter replacement in Madanpur',
      'Free digital TDS checking & Alkaline mineral cartridge upgrades',
      'Water softeners & commercial RO units for schools and clinics',
    ],
    recommendedServicesHi: [
      'मदनपुर में होम आरओ रिपेयर और ओरिजिनल फिल्टर बदलाव',
      'फ्री डिजिटल टीडीएस टेस्टिंग और एल्केलाइन मिनरल कार्ट्रिज अपग्रेड',
      'स्कूलों व क्लिनिक के लिए वाटर सॉफ्टनर और कमर्शियल आरओ',
    ],
    faqEn: [
      {
        q: 'Do you cover Madanpur and nearby villages on GT Road?',
        a: 'Yes, Madanpur bazaar, Umga area, and GT Road villages are regularly served by our Aurangabad technician team.',
      },
    ],
    faqHi: [
      {
        q: 'क्या मदनपुर और जीटी रोड के आसपास के गांवों में सर्विस मिलती है?',
        a: 'जी हाँ, मदनपुर बाजार, उमगा क्षेत्र और जीटी रोड के आसपास नियमित होम सर्विस उपलब्ध है।',
      },
    ],
  },
  {
    slug: 'haspura',
    nameEn: 'Haspura',
    nameHi: 'हसपुरा',
    pinCodes: ['824120'],
    distanceFromShop: '~48 km from Aurangabad Hub',
    responseTimeEn: 'Scheduled same-day / next-day visit',
    responseTimeHi: 'शेड्यूल्ड सेम-डे / अगले दिन विजिट',
    landmarksEn: ['Haspura Bazaar', 'Pachrukhiya Road', 'Daudnagar-Haspura Belt'],
    landmarksHi: ['हसपुरा बाजार', 'पचरुखिया रोड', 'दाउदनगर-हसपुरा क्षेत्र'],
    waterProfileEn:
      'Households and businesses in Haspura rely on RO+UV purifiers to handle borewell TDS and seasonal water impurities cleanly.',
    waterProfileHi:
      'हसपुरा के घरों और व्यवसायों में बोरवेल पानी के TDS और मौसमी अशुद्धियों को दूर करने के लिए आरओ+यूवी प्यूरीफायर और नियमित सर्विस जरूरी है।',
    headlineEn: 'RO Repair & Water Purifier Service in Haspura, Aurangabad Bihar',
    headlineHi: 'हसपुरा (औरंगाबाद, बिहार) में आरओ रिपेयर एवं वाटर प्यूरीफायर सर्विस',
    descriptionEn:
      'Complete RO service, filter kit change, booster pump repair, and new water purifier sales in Haspura, Aurangabad district.',
    descriptionHi:
      'हसपुरा में संपूर्ण आरओ सर्विस, फिल्टर किट बदलाव, बूस्टर पंप रिपेयर और नए वाटर प्यूरीफायर के लिए कॉल करें।',
    recommendedServicesEn: [
      'Full RO service, sediment/carbon & membrane change in Haspura',
      'New home RO installation & AMC support',
      'Commercial RO & water coolers for institutions',
    ],
    recommendedServicesHi: [
      'हसपुरा में फुल आरओ सर्विस और मेम्ब्रैन बदलाव',
      'नया घरेलू आरओ इंस्टॉलेशन और एएमसी सपोर्ट',
      'संस्थानों के लिए कमर्शियल आरओ एवं वाटर कूलर',
    ],
    faqEn: [
      {
        q: 'How can I book RO service in Haspura?',
        a: 'Call +91 98734 06777 or submit our quick repair booking form with your Haspura address for technician scheduling.',
      },
    ],
    faqHi: [
      {
        q: 'हसपुरा में आरओ सर्विस कैसे बुक करें?',
        a: '+91 98734 06777 पर कॉल करें या हमारी वेबसाइट पर रिपेयर फॉर्म भरें।',
      },
    ],
  },
  {
    slug: 'kutumba',
    nameEn: 'Kutumba & Amba',
    nameHi: 'कुटुम्बा एवं अम्बा',
    pinCodes: ['824111'],
    distanceFromShop: '~24 km from Aurangabad Hub',
    responseTimeEn: '2–3 hours doorstep visit',
    responseTimeHi: '2–3 घंटे में होम विजिट',
    landmarksEn: ['Amba Chowk', 'Kutumba Block Area', 'Chilhaki Road', 'Nabinagar-Amba Road'],
    landmarksHi: ['अम्बा चौक', 'कुटुम्बा प्रखंड क्षेत्र', 'चिल्हकी रोड', 'नवीनगर-अम्बा रोड'],
    waterProfileEn:
      'Amba and Kutumba block households often experience hard groundwater with high mineral content, making multi-stage RO + Alkaline purifiers and routine membrane maintenance important.',
    waterProfileHi:
      'अम्बा और कुटुम्बा प्रखंड के भूजल में खनिज व खारापन अधिक होने से मल्टी-स्टेज आरओ + एल्केलाइन प्यूरीफायर और नियमित सर्विस की जरूरत होती है।',
    headlineEn: 'RO Service, Repair & Purifier Sales in Kutumba & Amba, Aurangabad',
    headlineHi: 'कुटुम्बा एवं अम्बा (औरंगाबाद) में आरओ सर्विस, रिपेयर और बिक्री',
    descriptionEn:
      'Doorstep RO repair, genuine filter replacement, and water softener solutions across Amba, Kutumba, and surrounding villages in Aurangabad, Bihar.',
    descriptionHi:
      'अम्बा, कुटुम्बा और आसपास के गांवों में होम आरओ रिपेयर, ओरिजिनल फिल्टर बदलाव और वाटर सॉफ्टनर समाधान।',
    recommendedServicesEn: [
      'Doorstep RO repair & filter kit change in Amba & Kutumba',
      'Booster pump, SMPS & leakage fixes for all RO brands',
      'New Alkaline RO & water softeners with installation',
    ],
    recommendedServicesHi: [
      'अम्बा और कुटुम्बा में होम आरओ रिपेयर व फिल्टर किट बदलाव',
      'सभी ब्रांड्स के बूस्टर पंप, एडेप्टर और लीकेज की मरम्मत',
      'इंस्टॉलेशन के साथ नए एल्केलाइन आरओ और वाटर सॉफ्टनर',
    ],
    faqEn: [
      {
        q: 'Do you send technicians to Amba Chowk and Kutumba?',
        a: 'Yes, Amba and Kutumba are within ~24 km of our Aurangabad shop and we provide prompt doorstep service.',
      },
    ],
    faqHi: [
      {
        q: 'क्या अम्बा चौक और कुटुम्बा में आपके तकनीशियन आते हैं?',
        a: 'जी हाँ, अम्बा और कुटुम्बा हमारी शॉप से ~24 किमी दूर हैं और यहाँ त्वरित होम सर्विस उपलब्ध है।',
      },
    ],
  },
];

export const HOME_FAQS_EN = [
  {
    q: 'Where is the nearest RO repair shop in Aurangabad, Bihar?',
    a: 'Envirotec Enterprises is located at 29, Sinha College Road, near Devkriti Resort, Ramdiha, Aurangabad, Bihar 824101. We are open 7 days a week from 8:00 AM to 8:00 PM for walk-in repairs, spare parts, and new water purifiers, and we also provide same-day doorstep RO technician visits across Aurangabad.',
  },
  {
    q: 'How fast do you provide RO service near me in Aurangabad?',
    a: 'Within Aurangabad town (Sinha College Road, Ramdiha, Ramesh Chowk, GT Road, Maharajganj Road, Satyendra Nagar, Club Road, Karma Road), our RO technician typically arrives within 1 to 2 hours. Nearby towns like Barun, Deo, Obra, Madanpur, Amba, Rafiganj, Nabinagar, and Daudnagar receive same-day scheduled visits.',
  },
  {
    q: 'Which RO water purifier brands do you repair and service?',
    a: 'We repair and service all major and local brands including Kent RO, Aquaguard (Eureka Forbes), Livpure, Pureit, Blue Star, AO Smith, Havells, LG, Aquafresh, AquaX, OLIX, Thunderwell, and custom/assembled RO purifiers.',
  },
  {
    q: 'What is included in a standard RO service & filter change?',
    a: 'Our service includes raw & purified water TDS checking, sediment & carbon filter check/replacement, RO membrane performance testing, booster pump pressure check, tank sanitization, leakage inspection, and final TDS calibration.',
  },
  {
    q: 'Do you install water softeners for hard borewell water in Aurangabad?',
    a: 'Yes! Hard borewell water is common in Ramdiha, Sinha College Road, Obra, and Aurangabad district. We supply and install Bathroom Point Softeners, Whole-Home Automated Water Softeners, and Commercial Softener Plants to prevent hair fall, skin dryness, and white scaling on tiles, taps, and geysers.',
  },
  {
    q: 'Do you also handle Commercial RO Plants and Industrial ETP/STP?',
    a: 'Yes, Envirotec Enterprises supplies, installs, and maintains Commercial RO Plants (25 LPH to 10,000 LPH), Water Coolers with in-built RO (20–500 L), Bag Filters, Industrial RO Plants, DM Plants, and ETP/STP systems for hotels, hospitals, schools, factories, and offices.',
  },
];

export const HOME_FAQS_HI = [
  {
    q: 'औरंगाबाद, बिहार में सबसे नजदीकी आरओ रिपेयर शॉप कहाँ है?',
    a: 'एंवायरोटेक एंटरप्राइजेज 29, सिन्हा कॉलेज रोड, देवकृति रिसॉर्ट के पास, रामडीहा, औरंगाबाद, बिहार 824101 में स्थित है। हमारी शॉप सोमवार से रविवार सुबह 8 बजे से शाम 8 बजे तक खुली रहती है और हम पूरे औरंगाबाद में सेम-डे होम सर्विस भी देते हैं।',
  },
  {
    q: 'मेरे नजदीक आरओ तकनीशियन कितनी जल्दी आ सकते हैं?',
    a: 'औरंगाबाद शहर में हमारे तकनीशियन आमतौर पर 1 से 2 घंटे के भीतर पहुँच जाते हैं। बारुण, देव, ओबरा, मदनपुर, अम्बा, रफीगंज, नवीनगर और दाउदनगर में भी सेम-डे विजिट उपलब्ध है।',
  },
  {
    q: 'आप किन-किन ब्रांड्स के आरओ की रिपेयर और सर्विस करते हैं?',
    a: 'हम कैंट (Kent), एक्वागार्ड (Aquaguard), लिवप्योर (Livpure), प्यूरिट (Pureit), ब्लू स्टार, एओ स्मिथ, हैवेल्स, एलजी, AquaX, OLIX, Thunderwell और सभी असेंबल्ड/कस्टम आरओ की सर्विस व रिपेयर करते हैं।',
  },
  {
    q: 'क्या आप खारे बोरवेल पानी के लिए वाटर सॉफ्टनर भी लगाते हैं?',
    a: 'जी हाँ, औरंगाबाद के बोरवेल के खारे पानी से होने वाली सफेद पपड़ी और बालों के झड़ने की समस्या के लिए हम बाथरूम सॉफ्टनर, पूरे घर का ऑटोमैटिक सॉफ्टनर और कमर्शियल सॉफ्टनर प्लांट लगाते हैं।',
  },
];

export const PRODUCT_CATALOG = [
  {
    categoryEn: 'Home RO Purifiers',
    categoryHi: 'घरेलू आरओ प्यूरीफायर',
    items: [
      {
        nameEn: 'AquaX Swift (RO + UV + UF)',
        nameHi: 'AquaX Swift (आरओ + यूवी + यूएफ)',
        descEn: 'Multi-stage domestic RO purifier with UV & UF protection, ideal for high-TDS borewell and municipal water in Aurangabad.',
        descHi: 'औरंगाबाद के बोरवेल व सप्लाई पानी के लिए मल्टी-स्टेज आरओ + यूवी + यूएफ प्यूरीफायर।',
        image: '/aquax.jpeg',
      },
      {
        nameEn: 'Alkaline RO Purifier Series (pH 8.5+)',
        nameHi: 'एल्केलाइन आरओ प्यूरीफायर सीरीज़ (pH 8.5+)',
        descEn: 'Balances drinking water pH between 7.5–8.5 and enriches water with essential calcium, magnesium & copper minerals.',
        descHi: 'पीने के पानी का pH 7.5–8.5 के बीच संतुलित रखता है और आवश्यक मिनरल्स प्रदान करता है।',
        image: '/olix.jpeg',
      },
      {
        nameEn: 'OLIX Series RO Purifier',
        nameHi: 'OLIX सीरीज़ आरओ प्यूरीफायर',
        descEn: 'High-storage wall-mountable RO purifier engineered for Indian families with TDS controller and low maintenance cost.',
        descHi: 'भारतीय परिवारों के लिए उच्च स्टोरेज क्षमता, टीडीएस कंट्रोलर और कम मेंटेनेंस वाला आरओ।',
        image: '/olix.jpeg',
      },
      {
        nameEn: 'Thunderwell Purelle / Calvin',
        nameHi: 'Thunderwell Purelle / Calvin',
        descEn: 'Modern compact RO + Mineral + Alkaline purifier with transparent tank indicator and heavy-duty booster pump.',
        descHi: 'पारदर्शी टैंक इंडिकेटर और हैवी-ड्यूटी बूस्टर पंप के साथ आधुनिक एल्केलाइन आरओ।',
        image: '/thunderwell.jpeg',
      },
    ],
  },
  {
    categoryEn: 'Water Softeners',
    categoryHi: 'वाटर सॉफ्टनर',
    items: [
      {
        nameEn: 'Bathroom Point Softener',
        nameHi: 'बाथरूम पॉइंट सॉफ्टनर',
        descEn: 'Compact hard-water softener for showers, geysers, and washing machines—stops white scaling and reduces hair fall.',
        descHi: 'शॉवर, गीजर और वाशिंग मशीन के लिए कॉम्पैक्ट सॉफ्टनर—सफेद दाग व बालों का झड़ना कम करे।',
        image: '/bathroom-softner-new.jpeg',
      },
      {
        nameEn: 'Whole-Home Softener System',
        nameHi: 'पूरे घर का सॉफ्टनर सिस्टम',
        descEn: 'Automated resin-based softening vessel installed on main overhead tank supply for complete home plumbing protection.',
        descHi: 'पूरे घर की पाइपलाइन, नल और टाइल्स को खारे पानी से बचाने के लिए ऑटोमैटिक सॉफ्टनर।',
        image: '/whole-home-softner-new.jpeg',
      },
    ],
  },
  {
    categoryEn: 'Specialty Systems',
    categoryHi: 'विशेषज्ञ सिस्टम',
    items: [
      {
        nameEn: 'Under-Sink RO Systems',
        nameHi: 'अंडर-सिंक आरओ सिस्टम',
        descEn: 'Space-saving RO unit tucked neatly beneath your modular kitchen sink with a dedicated stainless steel faucet.',
        descHi: 'मॉड्यूलर किचन सिंक के नीचे फिट होने वाला स्पेस-सेविंग आरओ और स्टील फॉसेट।',
        image: '/under-sink.jpeg',
      },
      {
        nameEn: 'Hot & Cold RO Dispensers',
        nameHi: 'हॉट एंड कोल्ड आरओ डिस्पेंसर',
        descEn: '3-in-1 hot, chilled, and ambient purified drinking water dispenser with child-lock for homes, clinics & offices.',
        descHi: 'घर, क्लिनिक और ऑफिस के लिए तुरंत गर्म, ठंडा और नॉर्मल आरओ पानी देने वाला डिस्पेंसर।',
        image: '/ro-dispenser.jpeg',
      },
      {
        nameEn: 'Bag Filters & Tank Filtration',
        nameHi: 'बैग फिल्टर एवं टैंक फिल्टर',
        descEn: 'Heavy-duty pre-filtration before overhead water tanks to remove mud, sand, rust, and turbidity from borewell water.',
        descHi: 'छत की टंकी में जाने से पहले ही पानी से मिट्टी, रेत और जंग साफ करने वाला प्री-फिल्टर।',
        image: '/bag-filter-new.jpeg',
      },
    ],
  },
  {
    categoryEn: 'Commercial & Industrial',
    categoryHi: 'कमर्शियल एवं इंडस्ट्रियल',
    items: [
      {
        nameEn: 'Water Coolers (20–500 L) with In-Built RO',
        nameHi: 'वाटर कूलर (20–500 लीटर) इन-बिल्ट आरओ के साथ',
        descEn: 'Stainless steel cold drinking water coolers for schools, colleges, hospitals, temples & offices in Aurangabad.',
        descHi: 'स्कूल, कॉलेज, अस्पताल, मंदिर और ऑफिस के लिए स्टेनलेस स्टील वाटर कूलर।',
        image: '/water-cooler.jpeg',
      },
      {
        nameEn: 'Commercial RO Plants (25 LPH – 10,000 LPH)',
        nameHi: 'कमर्शियल आरओ प्लांट (25 LPH – 10,000 LPH)',
        descEn: 'High-recovery FRP/SS commercial RO plants for hotels, hospitals, water jar businesses, factories & institutions.',
        descHi: 'होटल, अस्पताल, वाटर जार प्लांट और फैक्ट्रियों के लिए हैवी-ड्यूटी कमर्शियल आरओ प्लांट।',
        image: '/commercial-ro-plants.jpeg',
      },
      {
        nameEn: 'Commercial Softener Plants (1KL–50KL)',
        nameHi: 'कमर्शियल सॉफ्टनर प्लांट (1KL–50KL)',
        descEn: 'High-capacity water softening vessels for boilers, cooling towers, laundries, and commercial buildings.',
        descHi: 'बॉयलर, कूलिंग टॉवर, लांड्री और बड़े भवनों के लिए कमर्शियल सॉफ्टनर प्लांट।',
        image: '/whole-home-softner-new.jpeg',
      },
      {
        nameEn: 'ETP/STP, DM Plant & Membrane Systems',
        nameHi: 'ETP/STP, डीएम प्लांट एवं मेम्ब्रैन सिस्टम',
        descEn: 'Custom Effluent Treatment, Sewage Treatment, Demineralisation plants, and CIP membrane cleaning services.',
        descHi: 'फैक्ट्रियों और संस्थानों के लिए ETP/STP, डीएम प्लांट और मेम्ब्रैन क्लीनिंग सेवाएं।',
        image: '/etp-stp.webp',
      },
    ],
  },
];

export const GALLERY_ITEMS = [
  {
    src: '/gallery/WhatsApp Image 2026-09-26 at 17.12.02.jpeg',
    alt: 'RO water purifier installation and repair by Envirotec Enterprises in Aurangabad, Bihar',
  },
  {
    src: '/gallery/WhatsApp Image 2026-09-26 at 17.12.03 (1).jpeg',
    alt: 'Commercial RO plant setup in Aurangabad district by Envirotec Enterprises',
  },
  {
    src: '/gallery/WhatsApp Image 2026-09-26 at 17.12.03 (2).jpeg',
    alt: 'Domestic RO purifier filter change and servicing near Sinha College Road, Aurangabad',
  },
  {
    src: '/gallery/WhatsApp Image 2026-09-26 at 17.12.03.jpeg',
    alt: 'Water softener vessel installation for hard borewell water in Aurangabad Bihar',
  },
  {
    src: '/gallery/WhatsApp Image 2026-09-26 at 17.12.04 (1).jpeg',
    alt: 'Industrial water treatment and RO membrane assembly at Envirotec Enterprises',
  },
  {
    src: '/gallery/WhatsApp Image 2026-09-26 at 17.12.04 (2).jpeg',
    alt: 'Same-day RO technician service and water quality testing in Aurangabad',
  },
  {
    src: '/gallery/WhatsApp Image 2026-09-26 at 17.12.04.jpeg',
    alt: 'Commercial water cooler and RO plant installation in Bihar',
  },
  {
    src: '/gallery/WhatsApp Image 2026-09-26 at 17.12.05 (1).jpeg',
    alt: 'Genuine RO spare parts, booster pump and membrane stock at Envirotec Enterprises shop',
  },
  {
    src: '/gallery/WhatsApp Image 2026-09-26 at 17.12.05.jpeg',
    alt: 'Whole-home water filtration and softener plant by Envirotec Enterprises Aurangabad',
  },
];
