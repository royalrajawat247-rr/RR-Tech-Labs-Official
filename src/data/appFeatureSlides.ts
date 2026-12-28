export type AppFeatureSlideMock =
  | 'meter'
  | 'templates'
  | 'editor'
  | 'pdf'
  | 'offline'
  | 'camera'
  | 'enhance'
  | 'merge'
  | 'lock'
  | 'calculator'
  | 'vault'
  | 'decoy'
  | 'themes'
  | 'schemes'
  | 'checklist'
  | 'bilingual'
  | 'links'
  | 'fonts'
  | 'symbols'
  | 'bio'
  | 'copy'
  | 'invoice'
  | 'khata'
  | 'whatsapp'
  | 'gst'
  | 'backup'
  | 'board'
  | 'dice'
  | 'ai-bot'
  | 'kundli'
  | 'tarot'
  | 'planets'
  | 'grid'
  | 'qr'
  | 'units'
  | 'shield'
  | 'pin';

export interface AppFeatureSlide {
  id: string;
  mock: AppFeatureSlideMock;
  titleEn: string;
  titleHi: string;
  captionEn: string;
  captionHi: string;
  metric: string;
  accentA: string;
  accentB: string;
  chipEn: string;
  chipHi: string;
  imageUrl?: string;
}

export const APP_FEATURE_SLIDES: Record<string, readonly AppFeatureSlide[]> = {
  'jobready-cv': [
    { id: 'cv-1', mock: 'editor', titleEn: 'Live Resume Sheet', titleHi: 'लाइव रिज्यूमे शीट', captionEn: 'Real sample name, role, experience & photo frame', captionHi: 'असली नाम, रोल, अनुभव और फोटो फ्रेम लेआउट', metric: 'A4', accentA: '#38BDF8', accentB: '#4F46E5', chipEn: 'LIVE SHEET', chipHi: 'लाइव शीट' },
    { id: 'cv-2', mock: 'meter', titleEn: 'ATS Score Analyzer (96%)', titleHi: 'ATS स्कोर एनालाइज़र (96%)', captionEn: 'Animated score meter with matched keyword chips', captionHi: 'मैच्ड कीवर्ड चिप्स के साथ एनिमेटेड स्कोर मीटर', metric: '96%', accentA: '#34D399', accentB: '#0EA5E9', chipEn: 'ATS READY', chipHi: 'ATS तैयार' },
    { id: 'cv-3', mock: 'templates', titleEn: 'Live Template Switcher', titleHi: 'लाइव टेम्पलेट स्विचर', captionEn: 'Cycles Classic, Modern & Executive column layouts', captionHi: 'क्लासिक, मॉडर्न और एक्जीक्यूटिव 3 लेआउट', metric: '3 Layouts', accentA: '#C084FC', accentB: '#EC4899', chipEn: 'TEMPLATES', chipHi: 'टेम्पलेट्स' },
    { id: 'cv-4', mock: 'pdf', titleEn: 'Instant A4 PDF Preview', titleHi: 'A4 PDF प्रीव्यू', captionEn: 'Crisp margins and animated export progress bar', captionHi: 'प्रिंट-रेडी A4 PDF और एनिमेटेड डाउनलोड बार', metric: '142 KB', accentA: '#FB923C', accentB: '#F59E0B', chipEn: 'FAST EXPORT', chipHi: 'तेज़ एक्सपोर्ट' },
    { id: 'cv-5', mock: 'offline', titleEn: 'Offline CV Draft Storage', titleHi: 'ऑफ़लाइन CV ड्राफ्ट्स', captionEn: 'Saved drafts with Edit & Copy actions on-device', captionHi: 'एडिट व कॉपी बटन के साथ लोकल ड्राफ्ट स्टोरेज', metric: '0 KB', accentA: '#22D3EE', accentB: '#10B981', chipEn: 'LOCAL-FIRST', chipHi: 'लोकल-फर्स्ट' },
  ],
  'purepdf-scanner': [
    { id: 'pdf-1', mock: 'camera', titleEn: 'Desk Viewfinder Auto-Crop', titleHi: 'डेस्क व्यूफाइंडर ऑटो-क्रॉप', captionEn: 'Overhead college notes & form with 4 glowing lock brackets', captionHi: 'कॉलेज नोट्स और फॉर्म पर 4 चमकते ऑटो-क्रॉप ब्रैकेट्स', metric: 'Auto', accentA: '#38BDF8', accentB: '#34D399', chipEn: 'EDGE LOCK', chipHi: 'एज लॉक' },
    { id: 'pdf-2', mock: 'enhance', titleEn: 'Before / After Laser Pass', titleHi: 'लेज़र शैडो रिमूवल पास', captionEn: 'Cyan beam turns shadowed paper photo into crisp A4 text', captionHi: 'सियान लेज़र से छाया हटे और साफ़ A4 टेक्स्ट बने', metric: 'Crisp', accentA: '#38BDF8', accentB: '#0EA5E9', chipEn: 'LASER B&W', chipHi: 'लेज़र B&W' },
    { id: 'pdf-3', mock: 'merge', titleEn: 'Fanned 4-Page PDF Stack', titleHi: '4-पेज PDF मर्ज स्टैक', captionEn: 'Combines Page 1 to Page 4 into a single glossy binder', captionHi: 'पेज 1 से पेज 4 को एक चमकदार PDF में जोड़ें', metric: '4 Pages', accentA: '#C084FC', accentB: '#EC4899', chipEn: 'MULTI-PAGE', chipHi: 'मल्टी-पेज' },
    { id: 'pdf-4', mock: 'pdf', titleEn: '4.8 MB → 620 KB (300 DPI)', titleHi: '4.8 MB → 620 KB (300 DPI)', captionEn: 'Size drop meter keeps every scanned character sharp', captionHi: '300 DPI क्लैरिटी रखते हुए PDF साइज़ तुरंत घटाएँ', metric: '-87%', accentA: '#34D399', accentB: '#0D9488', chipEn: 'COMPRESS', chipHi: 'कम्प्रेस' },
    { id: 'pdf-5', mock: 'lock', titleEn: 'Brushed-Metal PIN Shield', titleHi: 'ब्रश्ड-मेटल पिन सुरक्षा', captionEn: 'Seals A4 PDFs with 0 KB uploaded, on-device only', captionHi: '0 KB अपलोड के साथ डिवाइस पर ही पिन लॉक', metric: 'AES', accentA: '#FDE047', accentB: '#38BDF8', chipEn: 'PIN SHIELD', chipHi: 'पिन सुरक्षा' },
  ],
  'royal-vault': [
    { id: 'rv-1', mock: 'calculator', titleEn: 'Scientific Calculator', titleHi: 'साइंटिफिक कैलकुलेटर', captionEn: 'Live working expressions disguised on surface', captionHi: 'बाहर से सामान्य काम करने वाला कैलकुलेटर', metric: '1,548', accentA: '#F59E0B', accentB: '#FB923C', chipEn: 'DISGUISED', chipHi: 'छुपा हुआ' },
    { id: 'rv-2', mock: 'decoy', titleEn: 'Secret PIN Vault Door', titleHi: 'सीक्रेट पिन वॉल्ट डोर', captionEn: 'Smooth animated steel door unlock sequence', captionHi: 'पिन डालते ही स्मूथ वॉल्ट डोर अनलॉक एनिमेशन', metric: 'PIN', accentA: '#38BDF8', accentB: '#6366F1', chipEn: 'STEALTH', chipHi: 'स्टील्थ' },
    { id: 'rv-3', mock: 'vault', titleEn: 'Private Photo Grid', titleHi: 'प्राइवेट फ़ोटो ग्रिड', captionEn: 'Locked ID, family & bill albums with hide toggle', captionHi: 'लॉक शील्ड और इंस्टेंट हाइड टॉगल के साथ गैलरी', metric: 'Hidden', accentA: '#C084FC', accentB: '#EC4899', chipEn: 'LOCAL VAULT', chipHi: 'लोकल वॉल्ट' },
    { id: 'rv-4', mock: 'lock', titleEn: 'Encrypted Notes & PINs', titleHi: 'एन्क्रिप्टेड नोट्स व पासवर्ड', captionEn: 'Masked dots with 1-tap reveal & hide rows', captionHi: 'मास्क्ड पासवर्ड और 1-टैप रिवील सुविधा', metric: 'AES-256', accentA: '#34D399', accentB: '#059669', chipEn: 'ENCRYPTED', chipHi: 'एन्क्रिप्टेड' },
    { id: 'rv-5', mock: 'offline', titleEn: 'Auto-Lock Shield Timer', titleHi: 'ऑटो-लॉक काउंटडाउन शील्ड', captionEn: 'Locks instantly when switching browser tabs', captionHi: 'टैब बदलते ही तुरंत लॉक हो जाता है', metric: '0.1s', accentA: '#22D3EE', accentB: '#A855F7', chipEn: 'NO TRACKERS', chipHi: 'नो ट्रैकर्स' },
  ],
  'rr-digital-seva': [
    { id: 'ds-1', mock: 'schemes', titleEn: 'Bilingual Scheme Search', titleHi: 'द्विभाषी योजना सर्च', captionEn: 'Instant Hindi/English filter across real schemes', captionHi: 'हिंदी और अंग्रेजी में तुरंत सरकारी योजना खोज', metric: '50+', accentA: '#FB923C', accentB: '#EF4444', chipEn: 'CITIZEN HUB', chipHi: 'नागरिक हब' },
    { id: 'ds-2', mock: 'checklist', titleEn: 'Document Checklist', titleHi: 'दस्तावेज़ चेकलिस्ट', captionEn: 'Ticks Aadhaar, Income Cert., Passbook & Photo', captionHi: 'आधार, आय प्रमाण, पासबुक व फोटो चेकलिस्ट', metric: '4 / 4', accentA: '#34D399', accentB: '#0EA5E9', chipEn: 'READY LIST', chipHi: 'चेकलिस्ट' },
    { id: 'ds-3', mock: 'bilingual', titleEn: 'Eligibility Step Card', titleHi: 'पात्रता जांच कार्ड', captionEn: 'Highlights matching citizen benefit schemes', captionHi: 'पात्रता के अनुसार सही योजनाएं दिखाता है', metric: 'EN/HI', accentA: '#38BDF8', accentB: '#A855F7', chipEn: 'MATCHED', chipHi: 'मैच्ड' },
    { id: 'ds-4', mock: 'links', titleEn: 'Official Portal Shortcuts', titleHi: 'सीधे आधिकारिक पोर्टल', captionEn: 'Verified UIDAI, DigiLocker & PAN links', captionHi: 'सत्यापित UIDAI, DigiLocker व PAN लिंक्स', metric: 'Direct', accentA: '#FDE047', accentB: '#22C55E', chipEn: 'VERIFIED', chipHi: 'सत्यापित' },
    { id: 'ds-5', mock: 'offline', titleEn: 'Offline Saved Guides', titleHi: 'ऑफ़लाइन सेव गाइड्स', captionEn: 'Readable anytime with airplane-mode support', captionHi: 'बिना इंटरनेट भी तुरंत खुलने वाली गाइड्स', metric: 'Offline', accentA: '#C084FC', accentB: '#38BDF8', chipEn: 'AIRPLANE OK', chipHi: 'ऑफ़लाइन' },
  ],
  'stylish-fonts': [
    { id: 'sf-1', mock: 'fonts', titleEn: 'Live Unicode Transform', titleHi: 'लाइव यूनिकोड ट्रांसफ़ॉर्म', captionEn: 'Transforms "Royal Rajawat" into 4 distinct font styles', captionHi: '"Royal Rajawat" को तुरंत 4 स्टाइलिश फ़ॉन्ट में बदले', metric: '4 Live', accentA: '#EC4899', accentB: '#A855F7', chipEn: 'UNICODE', chipHi: 'यूनिकोड' },
    { id: 'sf-2', mock: 'symbols', titleEn: 'Gaming Clan Tag Maker', titleHi: 'गेमिंग निकनेम जनरेटर', captionEn: 'Cycles symbol-framed esports nicknames', captionHi: 'शानदार सिंबल वाले गेमिंग क्लैन नेम्स', metric: 'VIP', accentA: '#FB923C', accentB: '#FDE047', chipEn: 'ESPORTS', chipHi: 'ईस्पोर्ट्स' },
    { id: 'sf-3', mock: 'bio', titleEn: 'Instagram Bio Maker', titleHi: 'इंस्टा बायो मेकर', captionEn: 'Formats clean multi-line creator profile bios', captionHi: 'क्रिएटर के लिए साफ़ मल्टी-लाइन बायो कार्ड', metric: 'Ready', accentA: '#38BDF8', accentB: '#EC4899', chipEn: 'CREATOR', chipHi: 'क्रिएटर' },
    { id: 'sf-4', mock: 'copy', titleEn: '1-Tap Instant Copy', titleHi: '1-टैप इंस्टेंट कॉपी', captionEn: 'Copy action flashes "Copied!" confirmation pill', captionHi: 'कॉपी बटन दबाते ही तुरंत Copied! संदेश', metric: '1-Tap', accentA: '#34D399', accentB: '#22D3EE', chipEn: 'CLIPBOARD', chipHi: 'क्लिपबोर्ड' },
    { id: 'sf-5', mock: 'offline', titleEn: 'Favorite Styles Shelf', titleHi: 'पसंदीदा स्टाइल्स शेल्फ़', captionEn: 'Stores your pinned fonts locally offline', captionHi: 'आपकी पिन की गई स्टाइल्स डिवाइस में सेव', metric: 'Pinned', accentA: '#C084FC', accentB: '#34D399', chipEn: 'OFFLINE', chipHi: 'ऑफ़लाइन' },
  ],
  'billbook-gst': [
    { id: 'bb-1', mock: 'invoice', titleEn: 'Itemized GST Invoice', titleHi: 'GST इनवॉइस बिल्डर', captionEn: 'Shows qty, rate, 18% GST split & ₹ total', captionHi: 'मात्रा, दर, 18% GST विभाजन व कुल ₹ रकम', metric: '18% GST', accentA: '#10B981', accentB: '#0EA5E9', chipEn: 'TAX READY', chipHi: 'टैक्स रेडी' },
    { id: 'bb-2', mock: 'khata', titleEn: 'Udhaar Khata Ledger', titleHi: 'उधार खाता लेजर', captionEn: 'Real +₹1,500 Received & -₹800 Due rows', captionHi: '+₹1,500 प्राप्त और -₹800 बाकी का साफ़ हिसाब', metric: '₹ Sync', accentA: '#FDE047', accentB: '#FB923C', chipEn: 'LEDGER', chipHi: 'लेजर बुक' },
    { id: 'bb-3', mock: 'whatsapp', titleEn: 'WhatsApp Payment Reminder', titleHi: 'WhatsApp पेमेंट रिमाइंडर', captionEn: 'Preview message card with ₹ balance & send button', captionHi: 'बकाया ₹ बैलेंस के साथ तुरंत रिमाइंडर कार्ड', metric: '₹800', accentA: '#34D399', accentB: '#22C55E', chipEn: 'REMINDER', chipHi: 'रिमाइंडर' },
    { id: 'bb-4', mock: 'gst', titleEn: 'Thermal / PDF Receipt', titleHi: 'थर्मल / PDF रसीद', captionEn: 'Printable 58mm & A4 bill receipt preview', captionHi: 'दुकान हेडर के साथ प्रिंट-रेडी बिल रसीद', metric: '58mm', accentA: '#38BDF8', accentB: '#6366F1', chipEn: 'RECEIPT', chipHi: 'रसीद' },
    { id: 'bb-5', mock: 'backup', titleEn: 'Local JSON Backup', titleHi: 'लोकल JSON बैकअप', captionEn: 'Save & restore ledger records on-device', captionHi: 'दुकान के खाते का 1-टैप लोकल बैकअप', metric: 'Safe', accentA: '#C084FC', accentB: '#34D399', chipEn: 'OFFLINE DB', chipHi: 'ऑफ़लाइन DB' },
  ],
  'royal-ludo': [
    { id: 'ld-1', mock: 'board', titleEn: 'Obsidian 3D Ludo Board', titleHi: 'ऑब्सिडियन 3D लूडो बोर्ड', captionEn: 'Glossy carved paths, gold lane dividers & studio reflections', captionHi: 'चमकदार कांच और गोल्ड लेन वाला 3D बोर्ड', metric: '60 FPS', accentA: '#F43F5E', accentB: '#F59E0B', chipEn: 'COMING SOON', chipHi: 'जल्द आ रहा है', imageUrl: '/src/assets/images/ludo_board_3d_1798449008390.jpg' },
    { id: 'ld-2', mock: 'ai-bot', titleEn: 'Sculpted Crystal Tokens', titleHi: 'क्रिस्टल और गोल्ड गोटी सेट', captionEn: 'Metallic-rimmed 3D pawns with soft contact shadows', captionHi: 'मेटैलिक गोल्ड बेस के साथ 3D गोटियां', metric: '4 Sets', accentA: '#34D399', accentB: '#0EA5E9', chipEn: 'COMING SOON', chipHi: 'जल्द आ रहा है', imageUrl: '/src/assets/images/ludo_tokens_3d_1798449007240.jpg' },
    { id: 'ld-3', mock: 'dice', titleEn: 'Sapphire & Ivory 3D Die', titleHi: 'सैफायर और आइवरी 3D डाइस', captionEn: 'Beveled translucent die mid-roll with glowing gold pips', captionHi: 'चमकते गोल्ड पिप्स के साथ 3D डाइस रोल', metric: '6!', accentA: '#38BDF8', accentB: '#A855F7', chipEn: 'COMING SOON', chipHi: 'जल्द आ रहा है', imageUrl: '/src/assets/images/ludo_dice_3d_1798449008500.jpg' },
    { id: 'ld-4', mock: 'themes', titleEn: 'Tournament Crown Trophy', titleHi: 'टूर्नामेंट क्राउन ट्रॉफी', captionEn: 'Brushed gold royal crown pedestal with cyan/amber rim light', captionHi: 'रॉयल गोल्ड क्राउन ट्रॉफी और प्लेयर स्लॉट्स', metric: 'Apex', accentA: '#FDE047', accentB: '#FB923C', chipEn: 'COMING SOON', chipHi: 'जल्द आ रहा है', imageUrl: '/src/assets/images/ludo_trophy_3d_1798449008508.jpg' },
    { id: 'ld-5', mock: 'offline', titleEn: '4-Player Tabletop Setup', titleHi: '4-प्लेयर ऑफ़लाइन टेबलटॉप', captionEn: 'Complete dark studio glass board layout at 60 FPS', captionHi: '60 FPS पर साफ़ 4-प्लेयर ऑफ़लाइन गेमिंग', metric: '2–4P', accentA: '#C084FC', accentB: '#EC4899', chipEn: 'COMING SOON', chipHi: 'जल्द आ रहा है', imageUrl: '/src/assets/images/ludo_tabletop_3d_1798449029783.jpg' },
  ],
  'astro-vani': [
    { id: 'av-1', mock: 'kundli', titleEn: 'Brushed-Gold Kundli Plate', titleHi: 'ब्रास-गोल्ड वैदिक कुंडली प्लेट', captionEn: 'Embossed North Indian houses: Lagna, Guru, Shani & Surya', captionHi: 'लग्न, गुरु, शनि और सूर्य लेबल वाली गोल्ड प्लेट', metric: '12 Houses', accentA: '#FDE047', accentB: '#A855F7', chipEn: 'COMING SOON', chipHi: 'जल्द आ रहा है', imageUrl: '/src/assets/images/astro_kundli_3d_1798449008198.jpg' },
    { id: 'av-2', mock: 'tarot', titleEn: 'Gold-Foil 3D Tarot Spread', titleHi: 'गोल्ड-फॉइल 3D टैरो कार्ड्स', captionEn: 'Beveled THE SUN, THE STAR & THE MOON cards in perspective', captionHi: 'THE SUN, THE STAR और THE MOON कार्ड्स', metric: '78 Cards', accentA: '#EC4899', accentB: '#6366F1', chipEn: 'COMING SOON', chipHi: 'जल्द आ रहा है', imageUrl: '/src/assets/images/astro_tarot_3d_1798449008966.jpg' },
    { id: 'av-3', mock: 'planets', titleEn: 'Planetary Armillary Rings', titleHi: 'ग्रह आर्मिलरी 3D रिंग्स', captionEn: 'Brass & glass orbital rings over a deep starfield slate', captionHi: 'गहरे तारों वाले स्लेट पर ब्रास ग्रह रिंग्स', metric: '9 Graha', accentA: '#38BDF8', accentB: '#C084FC', chipEn: 'COMING SOON', chipHi: 'जल्द आ रहा है', imageUrl: '/src/assets/images/astro_armillary_3d_1798449027084.jpg' },
    { id: 'av-4', mock: 'bilingual', titleEn: 'Smoked-Glass Chart Dossier', titleHi: 'स्मोक-ग्लास कुंडली डोज़ियर', captionEn: 'Golden compass dividers with bilingual EN/HI reading blocks', captionHi: 'गोल्डन कंपास के साथ हिंदी व अंग्रेजी रीडिंग', metric: 'EN/HI', accentA: '#FB923C', accentB: '#FDE047', chipEn: 'COMING SOON', chipHi: 'जल्द आ रहा है', imageUrl: '/src/assets/images/astro_dossier_3d_1798449030149.jpg' },
    { id: 'av-5', mock: 'offline', titleEn: 'Sealed Local Birth Vault', titleHi: 'सुरक्षित लोकल जन्म वॉल्ट', captionEn: '0 KB Uploaded • Local Only on-device birth details shield', captionHi: '0 KB अपलोड • जन्म विवरण केवल डिवाइस पर सुरक्षित', metric: '0 KB', accentA: '#34D399', accentB: '#7C3AED', chipEn: 'COMING SOON', chipHi: 'जल्द आ रहा है', imageUrl: '/src/assets/images/astro_vault_3d_1798449028238.jpg' },
  ],
  'rr-quicktools': [
    { id: 'qt-1', mock: 'grid', titleEn: '20+ Micro-Tools 3D Grid', titleHi: '20+ माइक्रो-टूल्स 3D ग्रिड', captionEn: 'Beveled smoked-glass & titanium hardware utility tiles', captionHi: 'स्मोक-ग्लास व टाइटेनियम वाले 20+ टूल्स टाइल्स', metric: '20+', accentA: '#38BDF8', accentB: '#34D399', chipEn: 'COMING SOON', chipHi: 'जल्द आ रहा है', imageUrl: '/src/assets/images/quicktools_grid_3d_1798449031123.jpg' },
    { id: 'qt-2', mock: 'qr', titleEn: 'Precision QR Studio Core', titleHi: 'प्रिसीजन QR स्टूडियो कोर', captionEn: 'Instant UPI, Wi-Fi & link QR lattice exported in PNG/SVG', captionHi: 'UPI, Wi-Fi व लिंक QR तुरंत PNG/SVG में', metric: 'PNG/SVG', accentA: '#C084FC', accentB: '#38BDF8', chipEn: 'COMING SOON', chipHi: 'जल्द आ रहा है', imageUrl: '/src/assets/images/quicktools_core_3d_1798449027622.jpg' },
    { id: 'qt-3', mock: 'units', titleEn: 'Rotary Unit & EMI Dial', titleHi: 'यूनिट कन्वर्टर व EMI डायल', captionEn: 'Machined titanium dial gauge for offline unit & EMI math', captionHi: 'ऑफ़लाइन यूनिट कन्वर्टर व EMI कैलकुलेटर', metric: '15 Cats', accentA: '#FB923C', accentB: '#34D399', chipEn: 'COMING SOON', chipHi: 'जल्द आ रहा है', imageUrl: '/src/assets/images/quicktools_dial_3d_1798449052930.jpg' },
    { id: 'qt-4', mock: 'copy', titleEn: 'Glass JSON & Text Slates', titleHi: 'ग्लास JSON व टेक्स्ट स्लेट्स', captionEn: 'Layered smoked-glass panes for instant code formatting', captionHi: 'तेज़ JSON व टेक्स्ट फॉर्मेटिंग स्लेट्स', metric: 'Fast', accentA: '#EC4899', accentB: '#38BDF8', chipEn: 'COMING SOON', chipHi: 'जल्द आ रहा है', imageUrl: '/src/assets/images/quicktools_json_3d_1798449056278.jpg' },
    { id: 'qt-5', mock: 'offline', titleEn: '< 0.8s Offline Launch Core', titleHi: '< 0.8s ऑफ़लाइन लॉन्च कोर', captionEn: 'Compact titanium turbine core opening instantly offline', captionHi: 'तुरंत खुलने वाला हल्का ऑफ़लाइन टूलकिट', metric: '<0.8s', accentA: '#34D399', accentB: '#0EA5E9', chipEn: 'COMING SOON', chipHi: 'जल्द आ रहा है', imageUrl: '/src/assets/images/quicktools_speed_3d_1798449058019.jpg' },
  ],
};
