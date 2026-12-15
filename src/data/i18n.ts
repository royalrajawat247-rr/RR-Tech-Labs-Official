import type { AppAnchorId, PageRoute } from '../utils/router';
import type { StudioModelId } from '../three/models';

export type LanguageCode = 'en' | 'hi';

export interface AppCopyItem {
  id: AppAnchorId;
  indexLabel: string;
  name: string;
  tagline: string;
  categoryLabel: string;
  platformNote: string;
  sizeNote: string;
  authenticBadge: string;
  features: string[];
  releaseSummary: string;
}

export interface SiteDictionary {
  langButtonLabel: string;
  langAriaLabel: string;
  themeAriaPrefix: string;
  nav: Record<PageRoute, string>;
  home: {
    eyebrow: string;
    headline: string;
    subheadline: string;
    exploreAppsCta: string;
    orderProjectCta: string;
    studioCta: string;
    dragCue: string;
    pillars: { id: 'offline' | 'privacy' | 'webgl'; value: string; label: string }[];
    servicesEyebrow: string;
    servicesHeading: string;
    services: {
      id: string;
      orderType: '3D Website' | 'Mobile App' | 'Custom UI';
      title: string;
      description: string;
      ctaLabel: string;
    }[];
    inquiry: {
      eyebrow: string;
      heading: string;
      subtitle: string;
      typeLabel: string;
      types: ('3D Website' | 'Mobile App' | 'Custom UI')[];
      requirementLabel: string;
      requirementPlaceholder: string;
      sendBtn: string;
      sentStatus: string;
    };
  };
  apps: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    filters: { all: string; productivity: string; privacy: string; audio: string };
    launchBtn: string;
    comingSoonBtn: string;
    releasePrefix: string;
    targetsPrefix: string;
    dismissBtn: string;
    sponsoredLabel: string;
    sponsoredTitle: string;
    sponsoredDesc: string;
    analytics: {
      heading: string;
      subtitle: string;
      liveLabel: string;
      syncingLabel: string;
      totalDownloads: string;
      totalViews: string;
      totalUsage: string;
      totalShares: string;
      downloadsShort: string;
      usageShort: string;
      sharesShort: string;
    };
    items: Record<AppAnchorId, AppCopyItem>;
  };
  studio: {
    eyebrow: string;
    heading: string;
    inspectingPrefix: string;
    hologramGalleryBtn: string;
    threeJsBtn: string;
    modelViewerBtn: string;
    uploadBtn: string;
    hideControls: string;
    showControls: string;
    wireframeBtn: string;
    resetViewBtn: string;
    lightingLabel: string;
    rotationSpeedLabel: string;
    zoomLabel: string;
    zoomInBtn: string;
    zoomOutBtn: string;
    preparingText: string;
    arRoomBtn: string;
    arSlotBtn: string;
    arLaunchingText: string;
    arDesktopHint: string;
    models: Record<StudioModelId, { name: string; subtitle: string }>;
    lightingPresets: Record<'daylight' | 'obsidian' | 'atelier' | 'cobalt', string>;
    neonFilters: Record<'studio-daylight' | 'neon-purple' | 'royal-gold' | 'cyber-cyan', string>;
  };
  about: {
    eyebrow: string;
    heading: string;
    p1Prefix: string;
    p1Suffix: string;
    p2: string;
    leadershipLabel: string;
    founderRole: string;
    complianceLabel: string;
    complianceValue: string;
    complianceSub: string;
    stackHeading: string;
    pillars: { tag: string; title: string; description: string }[];
    hqHeading: string;
  };
  legal: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    tabs: { privacy: string; terms: string; support: string; faq: string };
    privacyTitle: string;
    privacyEffective: string;
    privacySections: { title: string; body: string }[];
    termsTitle: string;
    termsUpdated: string;
    termsSections: { title: string; body: string }[];
    faqTitle: string;
    faqSubtitle: string;
    faqs: { question: string; answer: string }[];
    supportTitle: string;
    supportDirect: string;
    openMailClient: string;
    ticketPrepared: string;
    sendViaEmail: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    topicLabel: string;
    messageLabel: string;
    messagePlaceholder: string;
    submitBtn: string;
  };
  footer: {
    foundedBy: string;
    rights: string;
  };
}

export const DICTIONARY: Record<LanguageCode, SiteDictionary> = {
  en: {
    langButtonLabel: 'EN / हिंदी',
    langAriaLabel: 'Switch language to Hindi',
    themeAriaPrefix: '3D Theme Switcher. Current theme:',
    nav: {
      home: 'Home',
      apps: 'Apps',
      '3d-lab': '3D Studio',
      about: 'About',
      legal: 'Legal & Support',
    },
    home: {
      eyebrow: 'Digital-First Software Studio • India (Global Operations)',
      headline: 'Precision offline software and real-time 3D web engineering.',
      subheadline:
        'RR Tech Labs builds high-speed, zero-watermark productivity utilities and spatial WebGL experiences engineered for complete user privacy.',
      exploreAppsCta: 'Explore Our Live Apps',
      orderProjectCta: 'Order Custom Website / App',
      studioCta: '3D Studio',
      dragCue: 'Drag 360° to rotate · Scroll to zoom',
      pillars: [
        { id: 'offline', value: '100% Offline', label: 'Local-First Architecture' },
        { id: 'privacy', value: 'Zero Cloud', label: 'Complete Data Privacy' },
        { id: 'webgl', value: 'WebGL 3D', label: '60 FPS Spatial UI' },
      ],
      servicesEyebrow: 'What We Build',
      servicesHeading: 'Custom Development Services',
      services: [
        {
          id: '3d-web',
          orderType: '3D Website',
          title: '3D Interactive Websites',
          description:
            'High-tech company portals, interactive 3D product showcases, and fast web apps.',
          ctaLabel: 'Order 3D Website',
        },
        {
          id: 'apps',
          orderType: 'Mobile App',
          title: 'Custom Android & Web Apps',
          description:
            'Offline productivity tools, business utilities, and high-speed PWAs.',
          ctaLabel: 'Order Custom App',
        },
        {
          id: 'ui-ai',
          orderType: 'Custom UI',
          title: 'Next-Gen UI/UX & AI Integration',
          description:
            'Futuristic dark-neon interfaces and smart AI tool integration.',
          ctaLabel: 'Order UI / AI System',
        },
      ],
      inquiry: {
        eyebrow: 'Direct Project Order',
        heading: 'Direct Project Inquiry',
        subtitle: 'Select your build category and send requirements directly with 1 tap.',
        typeLabel: 'Project Type',
        types: ['3D Website', 'Mobile App', 'Custom UI'],
        requirementLabel: 'Your Requirement',
        requirementPlaceholder:
          'Briefly describe your website, 3D portal, Android app, or UI/UX project goals...',
        sendBtn: 'Send Directly to royalrajawat247@gmail.com',
        sentStatus: 'Order inquiry opened for mail dispatch:',
      },
    },
    apps: {
      eyebrow: 'Official Product Catalog',
      heading: 'Our Apps & Store',
      subtitle:
        'Free, offline-capable mobile utilities crafted with zero watermarks and strict local data privacy.',
      filters: {
        all: 'All Products',
        productivity: 'Productivity',
        privacy: 'Privacy & Security',
        audio: 'Audio & Spatial',
      },
      launchBtn: 'Launch / Install App',
      comingSoonBtn: 'Live Link Coming Soon • Preview Ready',
      releasePrefix: 'Release Channel Ready',
      targetsPrefix: 'Distribution Targets:',
      dismissBtn: 'Dismiss',
      sponsoredLabel: 'Sponsored Partner',
      sponsoredTitle: 'Sponsored Partner',
      sponsoredDesc: '300 × 250 Adsterra Display Slot',
      analytics: {
        heading: 'Live App Downloads & Usage Analytics',
        subtitle: 'Real-time cross-app launches, views, slide previews & shares',
        liveLabel: 'Live Sync',
        syncingLabel: 'Syncing...',
        totalDownloads: 'App Launches / Downloads',
        totalViews: 'App Views',
        totalUsage: 'Total Usage',
        totalShares: 'Total Shares',
        downloadsShort: 'Downloads',
        usageShort: 'Usage',
        sharesShort: 'Shares',
      },
      items: {
        app1: {
          id: 'app1',
          indexLabel: '01',
          name: 'JobReady CV Maker',
          tagline: 'AI ATS Resume Builder, Zero Watermark',
          categoryLabel: 'Career Productivity',
          platformNote: 'Android · Offline Capable',
          sizeNote: '18.2 MB',
          authenticBadge: 'Zero Watermark',
          features: [
            'Real-time ATS keyword compatibility scorer',
            'Clean typography templates with zero watermarks',
            'Instant vector PDF export stored privately on device',
            'Section-by-section bullet impact guidance',
          ],
          releaseSummary:
            'Engineered to help candidates pass automated Applicant Tracking Systems without paywalls, forced sign-ins, or exported watermarks.',
        },
        app2: {
          id: 'app2',
          indexLabel: '02',
          name: 'Pure PDF Scanner & Editor',
          tagline: 'Offline Document Scanner & Locker',
          categoryLabel: 'Document Engineering',
          platformNote: 'Android · 100% Offline',
          sizeNote: '21.6 MB',
          authenticBadge: 'No Cloud Upload',
          features: [
            'Automatic perspective warp and shadow removal',
            'Multi-page PDF merge, reorder, and lossless compression',
            'On-device PIN locker for sensitive identity documents',
            'Zero cloud uploads or third-party document telemetry',
          ],
          releaseSummary:
            'Built for rapid on-device capture and document signing without uploading tax forms, contracts, or IDs to external servers.',
        },
        app3: {
          id: 'app3',
          indexLabel: '03',
          name: 'Royal Calculator Vault',
          tagline: 'Dual-Layer Privacy Vault',
          categoryLabel: 'Security & Privacy',
          platformNote: 'Android · Encrypted Local Vault',
          sizeNote: '14.5 MB',
          authenticBadge: 'Dual-PIN Vault',
          features: [
            'Full scientific calculator interface on the surface layer',
            'Dual-PIN architecture with isolated decoy vault space',
            'AES-encrypted media, notes, and private file chamber',
            'Instant auto-lock on app switch with zero background trace',
          ],
          releaseSummary:
            'Combines an everyday precision calculator with a hardware-grade encrypted local chamber protected by dual-PIN access control.',
        },
        app4: {
          id: 'app4',
          indexLabel: '04',
          name: 'MusiAmp: 3D Offline Music & Bass Pro',
          tagline:
            '100% Offline High-Fidelity Audio Player • 3D Holographic Vinyl Turntable • Hardware 5-Band Equalizer • 8D Spatial Pan & 200% Mega Bass Booster.',
          categoryLabel: '3D Spatial Audio',
          platformNote: 'Android · 100% Offline Audio',
          sizeNote: '16.8 MB',
          authenticBadge: 'Preview Ready',
          features: [
            '3D Holographic Vinyl Turntable with live beat particles',
            'Hardware 5-Band Pro Equalizer (60Hz–14kHz) & 200% Mega Bass',
            '8D Auto-Pan Spatial Audio & Real-Time 3D FFT Visualizer',
            'Ad-free local MP3/FLAC scanner with zero cloud tracking',
          ],
          releaseSummary:
            'Built for lossless offline music playback featuring a 3D holographic vinyl deck, 5-band hardware equalizer, 8D spatial audio panning, and 200% mega bass boost.',
        },
      },
    },
    studio: {
      eyebrow: '3D Hologram & WebGL Spatial Gallery',
      heading: '3D Model Studio',
      inspectingPrefix: 'Inspecting custom .GLB upload:',
      hologramGalleryBtn: '3D Hologram HD',
      threeJsBtn: 'Three.js WebGL',
      modelViewerBtn: 'Model-Viewer AR',
      uploadBtn: 'Upload .GLB Model',
      hideControls: 'Hide Controls',
      showControls: 'Show Controls',
      wireframeBtn: 'HUD Grid',
      resetViewBtn: 'Reset View',
      lightingLabel: 'Lighting Filter:',
      rotationSpeedLabel: 'Rotation Speed',
      zoomLabel: 'Optical Zoom',
      zoomInBtn: 'Zoom in 3D model',
      zoomOutBtn: 'Zoom out 3D model',
      preparingText: 'Preparing GLB geometry for Model-Viewer...',
      arRoomBtn: 'View in Room (WebXR AR)',
      arSlotBtn: 'Project into Room (AR)',
      arLaunchingText: 'Preparing WebXR spatial AR projection for your physical room...',
      arDesktopHint: 'WebXR / AR mode ready. Tap "Project into Room (AR)" on an ARCore/ARKit mobile browser, or drag to inspect in 3D.',
      models: {
        'rr-crown': {
          name: 'RR Sovereign Crown Core',
          subtitle: 'Interlocking metallic gold & neon-purple gyro rings around the 3D RR crown',
        },
        'quantum-dna': {
          name: 'Quantum DNA Double-Helix',
          subtitle: 'Luminous twisting purple & cyan energy strands inside a golden ring',
        },
        'celestial-astrolabe': {
          name: 'Celestial Astrolabe Sphere',
          subtitle: '5 Concentric rotating golden & cyan astronomical rings with glowing star nodes',
        },
        'holo-earth': {
          name: 'Holographic Earth & Orbital Satellites',
          subtitle: 'Glowing wireframe planet surrounded by multi-axis golden satellite orbits',
        },
        'neural-lotus': {
          name: 'Cybernetic Neural Lotus Core',
          subtitle: 'Layered glowing purple & gold geometric petals rotating in 3D space',
        },
        'wormhole-vortex': {
          name: 'Hyper-Space Wormhole Vortex',
          subtitle: 'Concentric glowing neon-cyan & gold energy rings tunneling in 3D',
        },
        'fusion-reactor': {
          name: 'Atomic Fusion Reactor',
          subtitle: 'High-speed orbiting electron rings around a glowing sapphire & gold core',
        },
        'sri-yantra': {
          name: 'Sacred Sri-Yantra 3D Geometry',
          subtitle: 'Intricate interlocking golden & neon-violet 3D sacred geometric pyramids',
        },
        'spiral-nebula': {
          name: 'Galactic Spiral Nebula Core',
          subtitle: '3D Swirling golden stardust arms orbiting a luminous purple core',
        },
        'diamond-prism': {
          name: 'Diamond Matrix Prism',
          subtitle: 'Faceted glowing cyan crystal suspended inside triple golden gimbal rings',
        },
      },
      lightingPresets: {
        daylight: 'Studio Daylight',
        obsidian: 'Obsidian Rim',
        atelier: 'Warm Atelier',
        cobalt: 'Cobalt Lab',
      },
      neonFilters: {
        'studio-daylight': 'Studio Daylight',
        'neon-purple': 'Neon Purple',
        'royal-gold': 'Royal Gold',
        'cyber-cyan': 'Cyber Cyan',
      },
    },
    about: {
      eyebrow: 'Corporate Profile',
      heading: 'Engineering local-first software for a global audience.',
      p1Prefix: 'Founded by',
      p1Suffix:
        'is an independent software and 3D WebGL engineering studio focused on high-utility tools that respect user privacy and operate reliably offline.',
      p2: 'Our vision is simple: replace bloated, ad-riddled subscription utilities with clean, instant applications that keep resumes, scanned documents, and private vaults strictly on the user’s own device.',
      leadershipLabel: 'Leadership',
      founderRole: 'Founder & Principal Architect',
      complianceLabel: 'Store Compliance',
      complianceValue: 'Udyam · Indus · Amazon',
      complianceSub: 'Verified publisher architecture',
      stackHeading: 'Core Technology Stack',
      pillars: [
        {
          tag: '01. 3D Spatial Engine',
          title: 'WebGL & Three.js Spatial Core',
          description:
            'Physically based rendering pipelines with procedural studio environment maps and hardware-accelerated 60 FPS kinematics.',
        },
        {
          tag: '02. Zero-Cloud Privacy',
          title: 'Local-First Encryption & Storage',
          description:
            'AES-grade device sandboxing ensuring PDFs, resumes, and vault files remain strictly under user custody.',
        },
        {
          tag: '03. On-Device AI Vision',
          title: 'Edge Computer Vision & ATS Parsing',
          description:
            'Deterministic document edge detection and structured resume parsing running directly on mobile silicon.',
        },
        {
          tag: '04. Global App Ecosystem',
          title: 'Firebase & Multi-Store Compliance',
          description:
            'Cloud-ready static deployment paired with Udyam, Indus Appstore, and Amazon Appstore privacy compliance.',
        },
      ],
      hqHeading: 'Global Studio Identity',
    },
    legal: {
      eyebrow: 'Compliance & Publisher Verification',
      heading: 'Legal & Support Center',
      subtitle:
        'Official documentation for Udyam registration, Indus Appstore, Amazon Appstore, and direct user support.',
      tabs: {
        privacy: 'Privacy Policy',
        terms: 'Terms of Service',
        faq: 'Corporate FAQ',
        support: 'Contact Support',
      },
      privacyTitle: 'Privacy Policy',
      privacyEffective: 'Effective Date: December 2026 · Entity: RR Tech Labs (Founder: Royal Rajawat)',
      privacySections: [
        {
          title: '1. Local-First & Offline Data Guarantee',
          body: 'RR Tech Labs applications—including JobReady CV Maker, Pure PDF Scanner & Editor, and Royal Calculator Vault—process documents, resumes, and encrypted vault assets directly on your device. We do not upload, sell, or harvest your personal files on external servers.',
        },
        {
          title: '2. Permissions & Device Access',
          body: 'Camera and local storage permissions requested by Pure PDF Scanner & Editor or Royal Calculator Vault are used exclusively to capture, encrypt, and export files you explicitly select. In the web 3D Model Studio, uploaded .glb files are parsed locally inside browser memory.',
        },
        {
          title: '3. Website Display Partners',
          body: 'Our web storefront may display a single non-intrusive 300×250 sponsored partner banner (Adsterra). No popups or background trackers are deployed within offline utility workflows.',
        },
        {
          title: '4. Data Inquiries & Grievance Contact',
          body: 'For privacy verification, store compliance audits, or data deletion requests, contact our Digital-First Software Studio • India (Global Operations) via official email at royalrajawat247@gmail.com.',
        },
      ],
      termsTitle: 'Terms of Service',
      termsUpdated: 'Updated: December 2026 · Digital-First Software Studio • India (Global Operations)',
      termsSections: [
        {
          title: '1. License & Acceptable Use',
          body: 'RR Tech Labs grants you a non-exclusive, revocable, personal and commercial license to use our free software utilities distributed via Firebase, Indus Appstore, and Amazon Appstore. You agree not to reverse-engineer, redistribute modified APKs, or misrepresent authorship.',
        },
        {
          title: '2. User Responsibility for Local Vault Backups',
          body: 'Because Royal Calculator Vault and Pure PDF Scanner & Editor store encrypted files strictly offline without cloud recovery, users are responsible for remembering vault PINs and backing up critical records.',
        },
        {
          title: '3. Intellectual Property',
          body: 'The RR Tech Labs name, emblem, 3D visual assets, and application source architectures are the intellectual property of RR Tech Labs and Royal Rajawat.',
        },
        {
          title: '4. Governing Law',
          body: 'These terms are governed by the laws of India, operating under RR Tech Labs (Digital-First Software Studio • India (Global Operations)). For legal notices, email royalrajawat247@gmail.com.',
        },
      ],
      faqTitle: 'Corporate & Store Verification FAQ',
      faqSubtitle: 'Structured answers for app store reviewers, enterprise partners, and users.',
      faqs: [
        {
          question: 'Who owns and operates RR Tech Labs?',
          answer:
            'RR Tech Labs is founded and led by Royal Rajawat and operates as a Digital-First Software Studio • India (Global Operations).',
        },
        {
          question: 'Do RR Tech Labs mobile apps work offline without uploading personal files?',
          answer:
            'Yes. JobReady CV Maker, Pure PDF Scanner & Editor, and Royal Calculator Vault run locally on your device so resumes, scans, and encrypted vault media never leave user custody.',
        },
        {
          question: 'Are exported resumes from JobReady CV Maker free of watermarks?',
          answer:
            'Yes. JobReady CV Maker exports clean, ATS-compatible PDF resumes with zero watermarks and no mandatory subscription paywall.',
        },
        {
          question: 'How do I download and install RR Tech Labs apps safely?',
          answer:
            'Each live app card on our Apps page links directly to its official Firebase App Distribution, Indus Appstore, or Amazon Appstore release channel. Upcoming releases like MusiAmp display a "Live Link Coming Soon • Preview Ready" badge until the official build link goes live.',
        },
        {
          question: 'Are local music files, PDFs, or resumes ever shared or tracked?',
          answer:
            'Never. All audio libraries in MusiAmp, documents in Pure PDF Scanner, resumes in JobReady CV Maker, and files in Royal Calculator Vault remain 100% encrypted and offline on your device with zero third-party telemetry.',
        },
        {
          question: 'How can app store compliance teams or users reach official support?',
          answer:
            'Official support and Udyam/store compliance verification requests are handled directly via royalrajawat247@gmail.com or the Contact Support tab.',
        },
      ],
      supportTitle: 'Contact Support',
      supportDirect: 'Direct dispatch to',
      openMailClient: 'Open Mail Client',
      ticketPrepared: 'Support Ticket Prepared:',
      sendViaEmail: 'Send via Email App',
      nameLabel: 'Full Name',
      namePlaceholder: 'Your name',
      emailLabel: 'Email Address',
      emailPlaceholder: 'you@domain.com',
      topicLabel: 'Product or Compliance Topic',
      messageLabel: 'Message',
      messagePlaceholder: 'Describe your question, bug report, or app store inquiry...',
      submitBtn: 'Submit Support Request',
    },
    footer: {
      foundedBy: 'Digital-First Software Studio • India (Global Operations) · royalrajawat247@gmail.com',
      rights: '© 2026 RR Tech Labs. All rights reserved.',
    },
  },
  hi: {
    langButtonLabel: 'EN / हिंदी',
    langAriaLabel: 'भाषा अंग्रेजी में बदलें',
    themeAriaPrefix: '3D थीम स्विचर। वर्तमान थीम:',
    nav: {
      home: 'होम',
      apps: 'ऐप्स',
      '3d-lab': '3D स्टूडियो',
      about: 'परिचय',
      legal: 'लीगल व सहायता',
    },
    home: {
      eyebrow: 'डिजिटल-फर्स्ट सॉफ़्टवेयर स्टूडियो • भारत (वैश्विक संचालन)',
      headline: 'सटीक ऑफलाइन सॉफ़्टवेयर और रियल-टाइम 3D वेब इंजीनियरिंग।',
      subheadline:
        'RR Tech Labs तेज़, बिना वॉटरमार्क वाले प्रोडक्टिविटी टूल्स और 3D WebGL अनुभव बनाता है जो आपकी पूरी गोपनीयता सुनिश्चित करते हैं।',
      exploreAppsCta: 'हमारे लाइव ऐप्स देखें',
      orderProjectCta: 'कस्टम वेबसाइट / ऐप ऑर्डर करें',
      studioCta: '3D स्टूडियो',
      dragCue: '360° घुमाने के लिए ड्रैग करें · ज़ूम करें',
      pillars: [
        { id: 'offline', value: '100% ऑफलाइन', label: 'लोकल-फर्स्ट आर्किटेक्चर' },
        { id: 'privacy', value: 'ज़ीरो क्लाउड', label: 'पूर्ण डेटा गोपनीयता' },
        { id: 'webgl', value: 'WebGL 3D', label: '60 FPS स्पैशियल UI' },
      ],
      servicesEyebrow: 'हम क्या बनाते हैं',
      servicesHeading: 'कस्टम डेवलपमेंट सेवाएँ',
      services: [
        {
          id: '3d-web',
          orderType: '3D Website',
          title: '3D इंटरैक्टिव वेबसाइट्स',
          description:
            'हाई-टेक कंपनी पोर्टल, 3D प्रोडक्ट शोकेस और तेज़ वेब एप्लिकेशन।',
          ctaLabel: '3D वेबसाइट ऑर्डर करें',
        },
        {
          id: 'apps',
          orderType: 'Mobile App',
          title: 'कस्टम Android और वेब ऐप्स',
          description:
            'ऑफलाइन प्रोडक्टिविटी टूल्स, बिज़नेस यूटिलिटीज़ और हाई-स्पीड PWAs।',
          ctaLabel: 'कस्टम ऐप ऑर्डर करें',
        },
        {
          id: 'ui-ai',
          orderType: 'Custom UI',
          title: 'नेक्स्ट-जेन UI/UX व AI इंटीग्रेशन',
          description:
            'फ्यूचरिस्टिक डार्क-नियॉन इंटरफ़ेस और स्मार्ट AI टूल इंटीग्रेशन।',
          ctaLabel: 'UI / AI सिस्टम ऑर्डर करें',
        },
      ],
      inquiry: {
        eyebrow: 'डायरेक्ट प्रोजेक्ट ऑर्डर',
        heading: 'सीधा प्रोजेक्ट पूछताछ कार्ड',
        subtitle: 'प्रोजेक्ट का प्रकार चुनें और 1 टैप में सीधे अपनी आवश्यकता भेजें।',
        typeLabel: 'प्रोजेक्ट प्रकार',
        types: ['3D Website', 'Mobile App', 'Custom UI'],
        requirementLabel: 'आपकी आवश्यकता',
        requirementPlaceholder:
          'अपनी वेबसाइट, 3D पोर्टल, Android ऐप या UI/UX प्रोजेक्ट के बारे में लिखें...',
        sendBtn: 'सीधे royalrajawat247@gmail.com पर भेजें',
        sentStatus: 'ईमेल भेजने के लिए ऑर्डर पूछताछ तैयार है:',
      },
    },
    apps: {
      eyebrow: 'आधिकारिक उत्पाद कैटलॉग',
      heading: 'हमारे ऐप्स और स्टोर',
      subtitle:
        'बिना वॉटरमार्क और सख्त लोकल डेटा सुरक्षा के साथ बनाए गए मुफ़्त, ऑफलाइन मोबाइल टूल्स।',
      filters: {
        all: 'सभी उत्पाद',
        productivity: 'प्रोडक्टिविटी',
        privacy: 'गोपनीयता व सुरक्षा',
        audio: 'ऑडियो व स्पैशियल',
      },
      launchBtn: 'ऐप लॉन्च / इंस्टॉल करें',
      comingSoonBtn: 'लाइव लिंक जल्द आ रहा है • प्रीव्यू तैयार',
      releasePrefix: 'रिलीज़ चैनल तैयार',
      targetsPrefix: 'वितरण प्लेटफ़ॉर्म:',
      dismissBtn: 'बंद करें',
      sponsoredLabel: 'प्रायोजित भागीदार',
      sponsoredTitle: 'प्रायोजित भागीदार',
      sponsoredDesc: '300 × 250 Adsterra विज्ञापन स्लॉट',
      analytics: {
        heading: 'लाइव ऐप डाउनलोड व उपयोग एनालिटिक्स',
        subtitle: 'सभी 4 फ्लैगशिप ऐप्स के रियल-टाइम लॉन्च, व्यूज, स्लाइड व शेयर',
        liveLabel: 'लाइव सिंक',
        syncingLabel: 'सिंक हो रहा है...',
        totalDownloads: 'ऐप लॉन्च / डाउनलोड',
        totalViews: 'ऐप व्यूज़',
        totalUsage: 'कुल उपयोग',
        totalShares: 'कुल शेयर',
        downloadsShort: 'डाउनलोड',
        usageShort: 'उपयोग',
        sharesShort: 'शेयर',
      },
      items: {
        app1: {
          id: 'app1',
          indexLabel: '01',
          name: 'JobReady CV Maker',
          tagline: 'AI ATS रिज्यूमे बिल्डर, ज़ीरो वॉटरमार्क',
          categoryLabel: 'करियर प्रोडक्टिविटी',
          platformNote: 'Android · ऑफलाइन सक्षम',
          sizeNote: '18.2 MB',
          authenticBadge: 'ज़ीरो वॉटरमार्क',
          features: [
            'रियल-टाइम ATS कीवर्ड संगतता स्कोरर',
            'बिना वॉटरमार्क के साफ और प्रोफेशनल टेम्पलेट्स',
            'डिवाइस पर सुरक्षित वेक्टर PDF एक्सपोर्ट',
            'हर सेक्शन के लिए सटीक बुलेट मार्गदर्शन',
          ],
          releaseSummary:
            'बिना किसी पेवॉल, लॉगिन या वॉटरमार्क के उम्मीदवारों को ATS स्क्रीनिंग पास करने के लिए डिज़ाइन किया गया।',
        },
        app2: {
          id: 'app2',
          indexLabel: '02',
          name: 'Pure PDF Scanner & Editor',
          tagline: 'ऑफलाइन डॉक्यूमेंट स्कैनर व लॉकर',
          categoryLabel: 'डॉक्यूमेंट इंजीनियरिंग',
          platformNote: 'Android · 100% ऑफलाइन',
          sizeNote: '21.6 MB',
          authenticBadge: 'नो क्लाउड अपलोड',
          features: [
            'ऑटोमैटिक पर्सपेक्टिव क्रॉप और शैडो रिमूवल',
            'मल्टी-पेज PDF मर्ज, रीऑर्डर और कम्प्रेशन',
            'संवेदनशील दस्तावेज़ों के लिए ऑन-डिवाइस पिन लॉकर',
            'बिना किसी क्लाउड अपलोड या टेलीमेट्री के सुरक्षा',
          ],
          releaseSummary:
            'दस्तावेज़ों को बाहरी सर्वर पर अपलोड किए बिना सीधे डिवाइस पर स्कैन और सुरक्षित रखने के लिए निर्मित।',
        },
        app3: {
          id: 'app3',
          indexLabel: '03',
          name: 'Royal Calculator Vault',
          tagline: 'डुअल-लेयर प्राइवेसी वॉल्ट',
          categoryLabel: 'सुरक्षा और गोपनीयता',
          platformNote: 'Android · एन्क्रिप्टेड लोकल वॉल्ट',
          sizeNote: '14.5 MB',
          authenticBadge: 'डुअल-पिन वॉल्ट',
          features: [
            'ऊपरी परत पर पूर्ण साइंटिफिक कैलकुलेटर इंटरफ़ेस',
            'डिकॉय वॉल्ट स्पेस के साथ डुअल-पिन सुरक्षा',
            'AES-एन्क्रिप्टेड मीडिया, नोट्स और प्राइवेट फ़ाइल चैंबर',
            'ऐप स्विच करने पर तुरंत ऑटो-लॉक सुरक्षा',
          ],
          releaseSummary:
            'दैनिक कैलकुलेटर को डुअल-पिन एक्सेस कंट्रोल वाले एन्क्रिप्टेड लोकल चैंबर के साथ जोड़ता है।',
        },
        app4: {
          id: 'app4',
          indexLabel: '04',
          name: 'MusiAmp: 3D Offline Music & Bass Pro',
          tagline:
            '100% ऑफलाइन हाई-फ़िडेलिटी ऑडियो प्लेयर • 3D होलोग्राफिक विनाइल टर्नटेबल • हार्डवेयर 5-बैंड इक्वलाइज़र • 8D स्पैशियल पैन और 200% मेगा बास बूस्टर।',
          categoryLabel: '3D स्पैशियल ऑडियो',
          platformNote: 'Android · 100% ऑफलाइन ऑडियो',
          sizeNote: '16.8 MB',
          authenticBadge: 'प्रीव्यू तैयार',
          features: [
            'बीट पार्टिकल्स के साथ 3D होलोग्राफिक विनाइल टर्नटेबल',
            'हार्डवेयर 5-बैंड प्रो इक्वलाइज़र (60Hz–14kHz) व 200% मेगा बास',
            '8D ऑटो-पैन स्पैशियल ऑडियो और रियल-टाइम 3D FFT विज़ुअलाइज़र',
            'बिना विज्ञापन और ज़ीरो-क्लाउड सुरक्षा वाला लोकल MP3/FLAC स्कैनर',
          ],
          releaseSummary:
            'क्रिस्टल-क्लियर ऑफलाइन MP3/FLAC प्लेबैक के लिए निर्मित, जिसमें 3D होलोग्राफिक टर्नटेबल, 5-बैंड हार्डवेयर EQ, 8D स्पैशियल साउंड और 200% मेगा बास बूस्ट शामिल हैं।',
        },
      },
    },
    studio: {
      eyebrow: '3D होलोग्राम और WebGL स्पैशियल गैलरी',
      heading: '3D मॉडल स्टूडियो',
      inspectingPrefix: 'कस्टम .GLB अपलोड:',
      hologramGalleryBtn: '3D होलोग्राम HD',
      threeJsBtn: 'Three.js WebGL',
      modelViewerBtn: 'Model-Viewer AR',
      uploadBtn: '.GLB मॉडल अपलोड करें',
      hideControls: 'कंट्रोल छुपाएं',
      showControls: 'कंट्रोल दिखाएं',
      wireframeBtn: 'HUD ग्रिड',
      resetViewBtn: 'व्यू रीसेट',
      lightingLabel: 'लाइटिंग फ़िल्टर:',
      rotationSpeedLabel: 'घूमने की गति',
      zoomLabel: 'ऑप्टिकल ज़ूम',
      zoomInBtn: '3D मॉडल ज़ूम इन करें',
      zoomOutBtn: '3D मॉडल ज़ूम आउट करें',
      preparingText: 'Model-Viewer के लिए GLB तैयार किया जा रहा है...',
      arRoomBtn: 'कमरे में देखें (WebXR AR)',
      arSlotBtn: 'अपने कमरे में प्रोजेक्ट करें (AR)',
      arLaunchingText: 'आपके कमरे में WebXR AR प्रोजेक्शन तैयार किया जा रहा है...',
      arDesktopHint: 'WebXR / AR मोड सक्रिय है। अपने कमरे में देखने के लिए ARCore/ARKit फ़ोन पर खोलें या यहीं 3D में घुमाकर देखें।',
      models: {
        'rr-crown': {
          name: 'RR सॉवरेन क्राउन कोर',
          subtitle: '3D RR मुकुट के चारों ओर इंटरलॉकिंग मेटैलिक गोल्ड और नियॉन-पर्पल जाइरो रिंग्स',
        },
        'quantum-dna': {
          name: 'क्वांटम DNA डबल-हेलिक्स',
          subtitle: 'गोल्डन रिंग के भीतर चमकदार ट्विस्टिंग पर्पल और सियान ऊर्जा स्ट्रैंड्स',
        },
        'celestial-astrolabe': {
          name: 'सेलेस्टियल एस्ट्रोलेब स्फ़ेयर',
          subtitle: 'चमकते स्टार नोड्स के साथ 5 संकेंद्रित रोटेटिंग गोल्डन और सियान एस्ट्रोनॉमिकल रिंग्स',
        },
        'holo-earth': {
          name: 'होलोग्राफिक अर्थ और ऑर्बिटल सैटेलाइट्स',
          subtitle: 'मल्टी-एक्सिस गोल्डन सैटेलाइट ऑर्बिट्स से घिरा चमकता वायरफ्रेम ग्रह',
        },
        'neural-lotus': {
          name: 'साइबरनेटिक न्यूरल लोटस कोर',
          subtitle: '3D स्पेस में रोटेट करती लेयर्ड चमकदार पर्पल और गोल्ड ज्यामितीय पंखुड़ियाँ',
        },
        'wormhole-vortex': {
          name: 'हाइपर-स्पेस वर्महोल वोर्टेक्स',
          subtitle: '3D में टनलिंग करती संकेंद्रित चमकती नियॉन-सियान और गोल्ड ऊर्जा रिंग्स',
        },
        'fusion-reactor': {
          name: 'एटॉमिक फ्यूज़न रिएक्टर',
          subtitle: 'चमकते नीलम और गोल्ड कोर के चारों ओर हाई-स्पीड ऑर्बिटिंग इलेक्ट्रॉन रिंग्स',
        },
        'sri-yantra': {
          name: 'पवित्र श्री-यंत्र 3D ज्योमेट्री',
          subtitle: 'जटिल इंटरलॉकिंग गोल्डन और नियॉन-वायलेट 3D पवित्र ज्यामितीय पिरामिड',
        },
        'spiral-nebula': {
          name: 'गैलेक्टिक स्पाइरल नेबुला कोर',
          subtitle: 'चमकदार पर्पल कोर की परिक्रमा करती 3D घूमती गोल्डन स्टारडस्ट भुजाएं',
        },
        'diamond-prism': {
          name: 'डायमंड मैट्रिक्स प्रिज्म',
          subtitle: 'ट्रिपल गोल्डन गिम्बल रिंग्स के भीतर निलंबित पहलूदार चमकता सियान क्रिस्टल',
        },
      },
      lightingPresets: {
        daylight: 'स्टूडियो डेलाइट',
        obsidian: 'ऑब्सिडियन रिम',
        atelier: 'वार्म एटेलियर',
        cobalt: 'कोबाल्ट लैब',
      },
      neonFilters: {
        'studio-daylight': 'स्टूडियो डेलाइट',
        'neon-purple': 'नियॉन पर्पल',
        'royal-gold': 'रॉयल गोल्ड',
        'cyber-cyan': 'साइबर सियान',
      },
    },
    about: {
      eyebrow: 'कॉर्पोरेट प्रोफ़ाइल',
      heading: 'वैश्विक उपयोगकर्ताओं के लिए लोकल-फर्स्ट सॉफ़्टवेयर निर्माण।',
      p1Prefix: 'संस्थापक',
      p1Suffix:
        'द्वारा स्थापित एक स्वतंत्र सॉफ़्टवेयर और 3D WebGL इंजीनियरिंग स्टूडियो है, जो उपयोगकर्ता की गोपनीयता का सम्मान करने वाले विश्वसनीय ऑफलाइन टूल्स पर केंद्रित है।',
      p2: 'हमारा दृष्टिकोण स्पष्ट है: जटिल और विज्ञापनों से भरे सब्सक्रिप्शन ऐप्स की जगह ऐसे तेज़ और स्वच्छ एप्लिकेशन बनाना जो आपके दस्तावेज़ और डेटा को पूरी तरह आपके डिवाइस पर सुरक्षित रखें।',
      leadershipLabel: 'नेतृत्व',
      founderRole: 'संस्थापक एवं मुख्य आर्किटेक्ट',
      complianceLabel: 'स्टोर अनुपालन',
      complianceValue: 'Udyam · Indus · Amazon',
      complianceSub: 'सत्यापित पब्लिशर आर्किटेक्चर',
      stackHeading: 'मुख्य तकनीकी स्टैक',
      pillars: [
        {
          tag: '01. 3D स्पैशियल इंजन',
          title: 'WebGL और Three.js स्पैशियल कोर',
          description:
            'प्रोसीजरल स्टूडियो एनवायरनमेंट मैप्स और हार्डवेयर-त्वरित 60 FPS रेंडरिंग पाइपलाइन।',
        },
        {
          tag: '02. ज़ीरो-क्लाउड प्राइवेसी',
          title: 'लोकल-फर्स्ट एन्क्रिप्शन और स्टोरेज',
          description:
            'AES-ग्रेड डिवाइस सैंडबॉक्सिंग ताकि PDF, रिज्यूमे और वॉल्ट फ़ाइलें केवल आपके नियंत्रण में रहें।',
        },
        {
          tag: '03. ऑन-डिवाइस AI विज़न',
          title: 'एज कंप्यूटर विज़न और ATS पार्सिंग',
          description:
            'मोबाइल डिवाइस पर सीधे चलने वाली दस्तावेज़ एज डिटेक्शन और रिज्यूमे विश्लेषण तकनीक।',
        },
        {
          tag: '04. ग्लोबल ऐप इकोसिस्टम',
          title: 'Firebase और मल्टी-स्टोर अनुपालन',
          description:
            'Udyam, Indus Appstore और Amazon Appstore गोपनीयता मानकों के अनुरूप क्लाउड-रेडी होस्टिंग।',
        },
      ],
      hqHeading: 'वैश्विक स्टूडियो पहचान',
    },
    legal: {
      eyebrow: 'अनुपालन एवं पब्लिशर सत्यापन',
      heading: 'लीगल व सहायता केंद्र',
      subtitle:
        'Udyam पंजीकरण, Indus Appstore, Amazon Appstore सत्यापन और सीधे उपयोगकर्ता समर्थन के लिए आधिकारिक दस्तावेज़।',
      tabs: {
        privacy: 'गोपनीयता नीति',
        terms: 'सेवा की शर्तें',
        faq: 'सामान्य प्रश्न (FAQ)',
        support: 'संपर्क सहायता',
      },
      privacyTitle: 'गोपनीयता नीति (Privacy Policy)',
      privacyEffective: 'प्रभावी तिथि: दिसंबर 2026 · संस्था: RR Tech Labs (संस्थापक: रॉयल राजावत)',
      privacySections: [
        {
          title: '1. लोकल-फर्स्ट और ऑफलाइन डेटा गारंटी',
          body: 'RR Tech Labs के ऐप्स—JobReady CV Maker, Pure PDF Scanner & Editor, और Royal Calculator Vault—दस्तावेज़ और वॉल्ट फ़ाइलों को सीधे आपके डिवाइस पर प्रोसेस करते हैं। हम आपकी व्यक्तिगत फ़ाइलों को किसी बाहरी सर्वर पर अपलोड या साझा नहीं करते।',
        },
        {
          title: '2. अनुमतियाँ और डिवाइस एक्सेस',
          body: 'कैमरा और लोकल स्टोरेज अनुमतियाँ केवल आपके द्वारा चुनी गई फ़ाइलों को स्कैन, एन्क्रिप्ट और एक्सपोर्ट करने के लिए उपयोग होती हैं। 3D मॉडल स्टूडियो में अपलोड की गई .glb फ़ाइलें ब्राउज़र मेमोरी में ही प्रोसेस होती हैं।',
        },
        {
          title: '3. वेबसाइट विज्ञापन भागीदार',
          body: 'हमारी वेबसाइट पर केवल एक गैर-दखलअंदाज़ी 300×250 प्रायोजित बैनर (Adsterra) प्रदर्शित किया जा सकता है। ऑफलाइन यूटिलिटीज़ में कोई पॉपअप या ट्रैकर नहीं है।',
        },
        {
          title: '4. गोपनीयता पूछताछ व शिकायत संपर्क',
          body: 'सत्यापन या डेटा संबंधी पूछताछ के लिए डिजिटल-फर्स्ट सॉफ़्टवेयर स्टूडियो • भारत (वैश्विक संचालन) से आधिकारिक ईमेल royalrajawat247@gmail.com पर संपर्क करें।',
        },
      ],
      termsTitle: 'सेवा की शर्तें (Terms of Service)',
      termsUpdated: 'अपडेटेड: दिसंबर 2026 · डिजिटल-फर्स्ट सॉफ़्टवेयर स्टूडियो • भारत (वैश्विक संचालन)',
      termsSections: [
        {
          title: '1. लाइसेंस और स्वीकार्य उपयोग',
          body: 'RR Tech Labs आपको Firebase, Indus Appstore और Amazon Appstore के माध्यम से वितरित हमारे मुफ़्त सॉफ़्टवेयर टूल्स का उपयोग करने का व्यक्तिगत और व्यावसायिक लाइसेंस प्रदान करता है।',
        },
        {
          title: '2. लोकल वॉल्ट बैकअप की ज़िम्मेदारी',
          body: 'चूँकि Royal Calculator Vault और Pure PDF Scanner बिना क्लाउड रिकवरी के पूरी तरह ऑफलाइन काम करते हैं, इसलिए अपने वॉल्ट पिन और महत्वपूर्ण फ़ाइलों का बैकअप सुरक्षित रखना उपयोगकर्ता की ज़िम्मेदारी है।',
        },
        {
          title: '3. बौद्धिक संपदा',
          body: 'RR Tech Labs नाम, लोगो, 3D विज़ुअल और एप्लिकेशन आर्किटेक्चर RR Tech Labs और रॉयल राजावत की बौद्धिक संपदा हैं।',
        },
        {
          title: '4. लागू कानून',
          body: 'ये शर्तें भारत के कानूनों द्वारा शासित हैं (डिजिटल-फर्स्ट सॉफ़्टवेयर स्टूडियो • भारत (वैश्विक संचालन))। आधिकारिक संपर्क: royalrajawat247@gmail.com।',
        },
      ],
      faqTitle: 'कॉर्पोरेट एवं ऐप स्टोर FAQ',
      faqSubtitle: 'ऐप स्टोर समीक्षकों, भागीदारों और उपयोगकर्ताओं के लिए स्पष्ट उत्तर।',
      faqs: [
        {
          question: 'RR Tech Labs का संचालन कौन करता है?',
          answer:
            'RR Tech Labs की स्थापना रॉयल राजावत ने की है और यह डिजिटल-फर्स्ट सॉफ़्टवेयर स्टूडियो • भारत (वैश्विक संचालन) के रूप में कार्य करता है।',
        },
        {
          question: 'क्या RR Tech Labs के मोबाइल ऐप्स बिना इंटरनेट के ऑफलाइन काम करते हैं?',
          answer:
            'हाँ। JobReady CV Maker, Pure PDF Scanner & Editor और Royal Calculator Vault सीधे आपके डिवाइस पर काम करते हैं ताकि आपका डेटा सुरक्षित रहे।',
        },
        {
          question: 'क्या JobReady CV Maker से बने रिज्यूमे में कोई वॉटरमार्क होता है?',
          answer:
            'नहीं। JobReady CV Maker बिना किसी वॉटरमार्क और बिना किसी सब्सक्रिप्शन शुल्क के साफ ATS PDF रिज्यूमे एक्सपोर्ट करता है।',
        },
        {
          question: 'मैं RR Tech Labs के ऐप्स सुरक्षित रूप से कैसे डाउनलोड और इंस्टॉल कर सकता हूँ?',
          answer:
            'ऐप्स पेज पर हर लाइव ऐप कार्ड सीधे आधिकारिक Firebase App Distribution, Indus Appstore या Amazon Appstore रिलीज़ से जुड़ा है। MusiAmp जैसे आगामी ऐप्स पर आधिकारिक लिंक आने तक "लाइव लिंक जल्द आ रहा है • प्रीव्यू तैयार" बैज दिखाई देता है।',
        },
        {
          question: 'क्या मेरे लोकल म्यूज़िक, PDF या रिज्यूमे कभी ट्रैक या अपलोड होते हैं?',
          answer:
            'बिल्कुल नहीं। MusiAmp की ऑडियो लाइब्रेरी, Pure PDF Scanner के दस्तावेज़, JobReady CV Maker के रिज्यूमे और Royal Calculator Vault की फ़ाइलें 100% आपके डिवाइस पर सुरक्षित और ऑफलाइन रहती हैं।',
        },
        {
          question: 'सपोर्ट या स्टोर सत्यापन के लिए संपर्क कैसे करें?',
          answer:
            'आप सीधे royalrajawat247@gmail.com पर ईमेल कर सकते हैं या संपर्क सहायता टैब से अनुरोध भेज सकते हैं।',
        },
      ],
      supportTitle: 'संपर्क सहायता',
      supportDirect: 'सीधा ईमेल पता:',
      openMailClient: 'मेल ऐप खोलें',
      ticketPrepared: 'सपोर्ट टिकट तैयार:',
      sendViaEmail: 'ईमेल ऐप से भेजें',
      nameLabel: 'पूरा नाम',
      namePlaceholder: 'आपका नाम',
      emailLabel: 'ईमेल पता',
      emailPlaceholder: 'you@domain.com',
      topicLabel: 'उत्पाद या विषय',
      messageLabel: 'संदेश',
      messagePlaceholder: 'अपना प्रश्न, बग रिपोर्ट या ऐप स्टोर पूछताछ लिखें...',
      submitBtn: 'सहायता अनुरोध भेजें',
    },
    footer: {
      foundedBy: 'डिजिटल-फर्स्ट सॉफ़्टवेयर स्टूडियो • भारत (वैश्विक संचालन) · royalrajawat247@gmail.com',
      rights: '© 2026 RR Tech Labs. सर्वाधिकार सुरक्षित।',
    },
  },
};
