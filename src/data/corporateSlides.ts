import type { LanguageCode } from './i18n';

export interface CorporateSlideItem {
  id: string;
  image: string;
  signagePosition: 'facade' | 'hologram' | 'nameplate' | 'corner';
  glowTone: 'gold' | 'violet' | 'cyan';
  en: {
    title: string;
    subtitle: string;
    signageTag: string;
    floorLabel: string;
  };
  hi: {
    title: string;
    subtitle: string;
    signageTag: string;
    floorLabel: string;
  };
}

export const CORPORATE_SLIDES: CorporateSlideItem[] = [
  {
    id: 'corp-hq',
    image: '/src/assets/images/corp_tower_hq_1797274639564.jpg',
    signagePosition: 'facade',
    glowTone: 'gold',
    en: {
      title: 'RR Tech Labs Headquarters',
      subtitle: 'Modern black-and-gold glass skyscraper tower at dusk with illuminated architectural facade',
      signageTag: 'RR TECH LABS HQ',
      floorLabel: 'Tower Spire',
    },
    hi: {
      title: 'RR Tech Labs मुख्यालय',
      subtitle: 'संध्या बेला में चमकता आधुनिक ब्लैक-एंड-गोल्ड ग्लास स्काईस्क्रेपर टॉवर',
      signageTag: 'RR TECH LABS HQ',
      floorLabel: 'मुख्यालय टॉवर',
    },
  },
  {
    id: 'corp-lobby',
    image: '/src/assets/images/corp_executive_lobby_1797274639278.jpg',
    signagePosition: 'hologram',
    glowTone: 'violet',
    en: {
      title: 'Grand Corporate Atrium Lobby',
      subtitle: 'Sleek dark marble entrance lobby with sophisticated architectural lighting',
      signageTag: 'RR ATRIUM CORE',
      floorLabel: 'Level 01 Atrium',
    },
    hi: {
      title: 'ग्रैंड कॉर्पोरेट एट्रियम लॉबी',
      subtitle: 'परिष्कृत वास्तुकला प्रकाश व्यवस्था के साथ चिकनी डार्क मार्बल प्रवेश लॉबी',
      signageTag: 'RR एट्रियम कोर',
      floorLabel: 'एट्रियम तल 01',
    },
  },
  {
    id: 'corp-founder',
    image: '/src/assets/images/corp_founder_desk_1797274640746.jpg',
    signagePosition: 'nameplate',
    glowTone: 'gold',
    en: {
      title: 'Founder & Architect Executive Suite',
      subtitle: 'Panoramic high-rise office desk overlooking the global metropolitan city skyline',
      signageTag: 'RR Tech Labs • Royal Rajawat',
      floorLabel: 'Executive Suite',
    },
    hi: {
      title: 'संस्थापक एवं आर्किटेक्ट एग्जीक्यूटिव सुइट',
      subtitle: 'वैश्विक महानगरीय क्षितिज को देखने वाला पैनोरमिक हाई-राइज ऑफिस डेस्क',
      signageTag: 'RR Tech Labs • Royal Rajawat',
      floorLabel: 'एग्जीक्यूटिव सुइट',
    },
  },
  {
    id: 'corp-ai-lab',
    image: '/src/assets/images/corp_ai_lab_1797274640836.jpg',
    signagePosition: 'corner',
    glowTone: 'cyan',
    en: {
      title: 'AI & Neural Engineering Lab',
      subtitle: 'Glass-walled software lab with engineers working on multi-monitor development setups',
      signageTag: 'RR AI & ATS ENGINE',
      floorLabel: 'Wing 04 Neural',
    },
    hi: {
      title: 'AI और न्यूरल इंजीनियरिंग लैब',
      subtitle: 'मल्टी-मॉनिटर सेटअप पर काम करते हुए इंजीनियरों वाली ग्लास-वॉल्डेड सॉफ्टवेयर लैब',
      signageTag: 'RR AI इंजन',
      floorLabel: 'विंग 04 न्यूरल',
    },
  },
  {
    id: 'corp-vault-room',
    image: '/src/assets/images/corp_security_vault_1797274641151.jpg',
    signagePosition: 'facade',
    glowTone: 'violet',
    en: {
      title: 'High-Security Data & Server Vault',
      subtitle: 'Futuristic enterprise server room with glowing blue and purple cryogenic racks',
      signageTag: 'RR LOCAL-FIRST CORE',
      floorLabel: 'Vault Core B2',
    },
    hi: {
      title: 'उच्च सुरक्षा डेटा और सर्वर वॉल्ट',
      subtitle: 'चमकते नीले और बैंगनी रैक वाला भविष्यवादी एंटरप्राइज सर्वर रूम',
      signageTag: 'RR LOCAL-FIRST CORE',
      floorLabel: 'सिक्योरिटी कोर',
    },
  },
  {
    id: 'corp-3d-studio',
    image: '/src/assets/images/studio_ai_brain_1797274310708.jpg',
    signagePosition: 'hologram',
    glowTone: 'violet',
    en: {
      title: '3D Spatial & WebGL Design Studio',
      subtitle: 'Modern creative studio equipped with large curved high-resolution displays',
      signageTag: 'RR 3D STUDIO',
      floorLabel: 'Spatial Wing 05',
    },
    hi: {
      title: '3D स्पैशियल और WebGL डिज़ाइन स्टूडियो',
      subtitle: 'बड़े घुमावदार हाई-रिज़ॉल्यूशन डिस्प्ले से लैस आधुनिक रचनात्मक स्टूडियो',
      signageTag: 'RR 3D स्टूडियो',
      floorLabel: 'स्पैशियल विंग 05',
    },
  },
  {
    id: 'corp-boardroom',
    image: '/src/assets/images/studio_glass_villa_1797274324764.jpg',
    signagePosition: 'corner',
    glowTone: 'gold',
    en: {
      title: 'Executive Glass Boardroom',
      subtitle: 'Luxury top-floor conference room featuring a long dark table and stunning city views',
      signageTag: 'RR BOARDROOM PAVILION',
      floorLabel: 'Sky Pavilion 28',
    },
    hi: {
      title: 'एग्जीक्यूटिव ग्लास बोर्डरूम',
      subtitle: 'लंबी डार्क टेबल और शानदार शहर के दृश्यों वाला लक्ज़री टॉप-फ्लोर सम्मेलन कक्ष',
      signageTag: 'RR बोर्डरूम',
      floorLabel: 'स्काई फ्लोर 28',
    },
  },
  {
    id: 'corp-mobile-lab',
    image: '/src/assets/images/studio_cyber_drone_1797274324493.jpg',
    signagePosition: 'corner',
    glowTone: 'cyan',
    en: {
      title: 'Mobile App Testing & QA Floor',
      subtitle: 'Sleek tech workspace outfitted with high-end smartphones and tablets on testing docks',
      signageTag: 'JobReady · PurePDF · Vault QA',
      floorLabel: 'Mobile Lab 07',
    },
    hi: {
      title: 'मोबाइल ऐप परीक्षण और QA फ्लोर',
      subtitle: 'टेस्टिंग डॉक पर स्मार्टफोन और टैबलेट से सुसज्जित स्नैपी टेक वर्कस्पेस',
      signageTag: 'JobReady · PurePDF · Vault QA',
      floorLabel: 'मोबाइल लैब 07',
    },
  },
  {
    id: 'corp-cyber-ops',
    image: '/src/assets/images/corp_ai_lab_1797274640836.jpg',
    signagePosition: 'hologram',
    glowTone: 'violet',
    en: {
      title: 'Cybersecurity & Privacy Operations Room',
      subtitle: 'Dark-toned high-tech monitoring command center ensuring strict zero-telemetry compliance',
      signageTag: 'RR ZERO-CLOUD OP',
      floorLabel: 'Ops Center B1',
    },
    hi: {
      title: 'साइबर सुरक्षा और गोपनीयता संचालन कक्ष',
      subtitle: 'सख्त ज़ीरो-टेलिमेट्री अनुपालन सुनिश्चित करने वाला डार्क-टोन हाई-टेक मॉनिटरिंग कमांड सेंटर',
      signageTag: 'RR ज़ीरो-क्लाउड ऑप्स',
      floorLabel: 'ऑप्स सेंटर B1',
    },
  },
  {
    id: 'corp-devops',
    image: '/src/assets/images/corp_executive_lobby_1797274639278.jpg',
    signagePosition: 'corner',
    glowTone: 'cyan',
    en: {
      title: 'Cloud Infrastructure & DevOps Wing',
      subtitle: 'Modern collaborative glass office workspace optimized for agile engineering sprints',
      signageTag: 'RR DEVOPS & CI/CD',
      floorLabel: 'Wing 09 Cloud',
    },
    hi: {
      title: 'क्लाउड इन्फ्रास्ट्रक्चर और DevOps विंग',
      subtitle: 'चुस्त इंजीनियरिंग स्प्रिंट के लिए अनुकूलित आधुनिक सहयोगी ग्लास ऑफिस वर्कस्पेस',
      signageTag: 'RR DevOps और CI/CD',
      floorLabel: 'विंग 09 क्लाउड',
    },
  },
  {
    id: 'corp-demo-lounge',
    image: '/src/assets/images/studio_glass_villa_1797274324764.jpg',
    signagePosition: 'nameplate',
    glowTone: 'gold',
    en: {
      title: 'Client Experience & Demo Lounge',
      subtitle: 'Luxury minimalist tech lounge designed for welcoming enterprise partners and visitors',
      signageTag: 'RR CLIENT EXPERIENCE',
      floorLabel: 'Level 02 Lounge',
    },
    hi: {
      title: 'क्लाइंट अनुभव और डेमो लाउंज',
      subtitle: 'कॉर्पोरेट आगंतुकों और भागीदारों के स्वागत के लिए डिज़ाइन किया गया लक्ज़री मिनिमलिस्ट लाउंज',
      signageTag: 'RR क्लाइंट अनुभव',
      floorLabel: 'तल 02 लाउंज',
    },
  },
  {
    id: 'corp-prototyping',
    image: '/src/assets/images/studio_ai_brain_1797274310708.jpg',
    signagePosition: 'hologram',
    glowTone: 'cyan',
    en: {
      title: 'Innovation & R&D Prototyping Lab',
      subtitle: 'Clean architectural tech lab equipped with state-of-the-art testing hardware',
      signageTag: 'RR R&D PROTOTYPING',
      floorLabel: 'R&D Deck 11',
    },
    hi: {
      title: 'नवाचार और R&D प्रोटोटाइपिंग लैब',
      subtitle: 'अत्याधुनिक परीक्षण हार्डवेयर से लैस स्वच्छ वास्तुकला तकनीकी लैब',
      signageTag: 'RR R&D प्रोटोटाइपिंग',
      floorLabel: 'R&D डेक 11',
    },
  },
  {
    id: 'corp-cafeteria',
    image: '/src/assets/images/studio_tourbillon_watch_1797274324172.jpg',
    signagePosition: 'corner',
    glowTone: 'gold',
    en: {
      title: 'Employee Sky Cafeteria & Break Zone',
      subtitle: 'Modern glass-walled lounge overlooking lush landscaped greenery and horizon views',
      signageTag: 'RR SKY CAFETERIA',
      floorLabel: 'Sky Terrace 18',
    },
    hi: {
      title: 'कर्मचारी स्काई कैफेटेरिया और ब्रेक ज़ोन',
      subtitle: 'हरी भरी हरियाली और क्षितिज के दृश्यों को देखने वाला आधुनिक ग्लास-वॉल्डेड लाउंज',
      signageTag: 'RR स्काई कैफेटेरिया',
      floorLabel: 'स्काई टेरेस 18',
    },
  },
  {
    id: 'corp-helipad',
    image: '/src/assets/images/studio_hq_architecture_1796537135295.jpg',
    signagePosition: 'facade',
    glowTone: 'gold',
    en: {
      title: 'Rooftop Sky Deck & Helipad Lounge',
      subtitle: 'High-rise architectural glass terrace at sunset overlooking the metropolitan skyline',
      signageTag: 'RR SKY DECK & LOUNGE',
      floorLabel: 'Summit Deck',
    },
    hi: {
      title: 'रूफटॉप स्काई डेक और हेलीपैड लाउंज',
      subtitle: 'सूर्यास्त के समय महानगरीय क्षितिज को देखने वाला हाई-राइज ग्लास टेरेस',
      signageTag: 'RR स्काई डेक',
      floorLabel: 'समिट डेक',
    },
  },
  {
    id: 'corp-night-tower',
    image: '/src/assets/images/corp_tower_night_1797274642066.jpg',
    signagePosition: 'facade',
    glowTone: 'gold',
    en: {
      title: 'Nighttime Illuminated RR Tower',
      subtitle: 'Dramatic night-sky architectural view of the illuminated skyscraper headquarters',
      signageTag: 'RR TECH LABS TOWER',
      floorLabel: '24/7 Operations',
    },
    hi: {
      title: 'रात्रि में जगमगाता RR टॉवर',
      subtitle: 'रोशन गगनचुंबी मुख्यालय का नाटकीय रात्रि-आकाश वास्तुकला दृश्य',
      signageTag: 'RR TECH LABS TOWER',
      floorLabel: 'रात्रि संचालन',
    },
  },
];

export function getLocalizedCorporateSlides(lang: LanguageCode) {
  return CORPORATE_SLIDES.map((s) => ({
    id: s.id,
    image: s.image,
    signagePosition: s.signagePosition,
    glowTone: s.glowTone,
    ...s[lang],
  }));
}
