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
    filters: { all: string; mystic: string; office: string; finance: string; security: string; games: string };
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
      offlineLabel: string;
      totalDownloads: string;
      totalViews: string;
      totalUsage: string;
      totalShares: string;
      totalSlides: string;
      downloadsShort: string;
      viewsShort: string;
      usageShort: string;
      sharesShort: string;
      slidesShort: string;
      filterAll: string;
      filterLive: string;
      filterUpcoming: string;
      sortCatalog: string;
      sortDownloads: string;
      sortEngagement: string;
      topAppLabel: string;
      statusLive: string;
      statusSoon: string;
      catalogBreakdown: string;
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
    tabs: {
      privacy: string;
      disclaimer: string;
      refund: string;
      terms: string;
      support: string;
      faq: string;
    };
    privacyTitle: string;
    privacyEffective: string;
    privacySections: { title: string; body: string }[];
    disclaimerTitle: string;
    disclaimerUpdated: string;
    disclaimerSections: { title: string; body: string }[];
    refundTitle: string;
    refundUpdated: string;
    refundSections: { title: string; body: string }[];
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
      'not-found': 'Not Found',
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
        mystic: 'Mystic & Astronomy',
        office: 'Office & Career',
        finance: 'Finance & Merchants',
        security: 'Security & Power',
        games: 'Games & Media',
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
        heading: 'Store Telemetry & Download Counter',
        subtitle: 'Live launches, storefront views, slide previews & shares across all 8 offline apps',
        liveLabel: 'Live Sync',
        syncingLabel: 'Syncing...',
        offlineLabel: 'Local Mode',
        totalDownloads: 'Downloads',
        totalViews: 'Storefront Views',
        totalUsage: 'Total Interactions',
        totalShares: 'Total Shares',
        totalSlides: 'Slide Previews',
        downloadsShort: 'Downloads',
        viewsShort: 'Views',
        usageShort: 'Total',
        sharesShort: 'Shares',
        slidesShort: 'Slides',
        filterAll: 'All',
        filterLive: 'Live',
        filterUpcoming: 'Upcoming',
        sortCatalog: 'Catalog',
        sortDownloads: 'Downloads',
        sortEngagement: 'Activity',
        topAppLabel: 'Most Active',
        statusLive: 'Live',
        statusSoon: 'Soon',
        catalogBreakdown: 'Per-App Telemetry Breakdown',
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
          name: 'RR Digital Seva',
          tagline: 'Sarkari Yojana & Citizen Service Portal',
          categoryLabel: 'Citizen Services',
          platformNote: 'Web & PWA · Live Service Desk',
          sizeNote: '12.4 MB',
          authenticBadge: 'Live Portal',
          features: [
            'Instant status tracker for central & state Sarkari Yojana schemes',
            'Direct offline document checklist for Aadhaar, PAN & ration cards',
            'Bilingual Hindi and English guidance with 1-tap assistant',
            'Secure local storage with zero intermediary data collection',
          ],
          releaseSummary:
            'Empowering citizens with transparent access to government welfare schemes, digital document assistance, and scheme eligibility checks.',
        },
        app5: {
          id: 'app5',
          indexLabel: '05',
          name: 'Royal Ludo: Apex Edition',
          tagline: '3D Board Game & Multiplayer Pass-and-Play',
          categoryLabel: '3D Board Game',
          platformNote: 'Android & Web · Coming Soon',
          sizeNote: '34.2 MB',
          authenticBadge: 'Coming Soon',
          features: [
            'Immersive 3D physics dice roll and smooth pawn sliding',
            'Local pass-and-play up to 4 players without internet',
            'Stunning Royal Gold & AMOLED neon cyberpunk boards',
            'Zero ads or interrupted match sequences',
          ],
          releaseSummary:
            'The classic board game reimagined with 3D WebGL physics, gorgeous board skins, and seamless offline multiplayer sessions.',
        },
        app6: {
          id: 'app6',
          indexLabel: '06',
          name: 'AstroVani: Desi Tarot & Kundli AI',
          tagline: 'Vedic Kundli Charts & Offline Astrology Insights',
          categoryLabel: 'Astrology & Insights',
          platformNote: 'Android & Web · Coming Soon',
          sizeNote: '22.8 MB',
          authenticBadge: 'Coming Soon',
          features: [
            'Precise Vedic Janam Kundli and Dasha calculations',
            'Daily personal horoscope and tarot card draws',
            '100% offline ephemeris data custody',
            'Bilingual predictions in Hindi, Sanskrit and English',
          ],
          releaseSummary:
            'Discover astrological insights, Kundli matching, and daily horoscope guidance powered by high-speed local mathematical algorithms.',
        },
        app7: {
          id: 'app7',
          indexLabel: '07',
          name: 'RR QuickTools Hub',
          tagline: 'Offline Utilities, QR Scanner & File Compressor Pack',
          categoryLabel: 'Multi-Utility Toolkit',
          platformNote: 'Android & Web · Coming Soon',
          sizeNote: '15.6 MB',
          authenticBadge: 'Coming Soon',
          features: [
            'Lightning-fast QR code and barcode scanner',
            'Batch image compressor and format converter',
            'Unit converter, financial GST & EMI calculator suite',
            'Zero battery drain with lightweight native modules',
          ],
          releaseSummary:
            'All essential everyday digital utilities packed into a single ultra-fast offline application with zero bloatware or background battery drain.',
        },
        app8: {
          id: 'app8',
          indexLabel: '08',
          name: 'Free UPI Payment Soundbox',
          tagline: 'Instant QR Audio Alert & Merchant Receiver',
          categoryLabel: 'Finance & Merchants',
          platformNote: 'Android & Web · Audio DSP',
          sizeNote: '11.8 MB',
          authenticBadge: 'Zero Commission',
          features: [
            'Instant voice confirmation for incoming UPI payments',
            'Dynamic QR code generation for shops & merchants',
            'Daily collection ledger with offline SQLite backup',
            'Zero gateway commission or hidden transaction fees',
          ],
          releaseSummary:
            'Empower retail shops and street merchants with instant voice payment alerts and zero-fee QR collection tracking.',
        },
        app9: {
          id: 'app9',
          indexLabel: '09',
          name: 'GST & Udhaar Khata Ledger',
          tagline: 'Merchant Credit Book & Tax Calculator Suite',
          categoryLabel: 'Finance & Merchants',
          platformNote: 'Android & Web · 100% Offline',
          sizeNote: '16.5 MB',
          authenticBadge: '100% Offline',
          features: [
            'Customer credit (Udhaar) tracking with WhatsApp reminders',
            'Automatic GST invoice generation and tax summary report',
            'Local-first SQLite encryption with password lock',
            'Export PDF statements instantly without cloud syncing',
          ],
          releaseSummary:
            'Comprehensive business ledger and tax assistant designed for Indian MSMEs to manage daily cash flow and customer credit securely.',
        },
        app10: {
          id: 'app10',
          indexLabel: '10',
          name: 'Royal Block Blast 3D',
          tagline: 'Immersive Puzzle Game & Brain Teaser',
          categoryLabel: 'Games & Media',
          platformNote: 'Android & Web · 60 FPS WebGL',
          sizeNote: '28.4 MB',
          authenticBadge: '60 FPS WebGL',
          features: [
            'Smooth 3D physics block placement and glowing particle FX',
            'Endless offline puzzle mode with zero banner ads',
            'Cyberpunk neon dark themes and satisfying audio feedback',
            'Local high-score vault stored securely on device',
          ],
          releaseSummary:
            'Addictive 3D block matching puzzle game featuring buttery-smooth 60 FPS WebGL animations and zero intrusive advertisements.',
        },
        app11: {
          id: 'app11',
          indexLabel: '11',
          name: 'MusiAmp Offline Music Player',
          tagline: 'Audiophile Equalizer & Local FLAC Player',
          categoryLabel: 'Games & Media',
          platformNote: 'Android & Web · Web Audio DSP',
          sizeNote: '19.8 MB',
          authenticBadge: 'Lossless Audio',
          features: [
            'Lossless FLAC, WAV & MP3 local audio playback',
            '10-band graphic equalizer with spatial bass boost',
            'Real-time 60 FPS hardware frequency spectrum visualizer',
            'Zero cloud streaming battery drain or subscription lock',
          ],
          releaseSummary:
            'High-fidelity offline music player engineered with professional audio DSP equalization and real-time WebGL frequency spectrums.',
        },
        app12: {
          id: 'app12',
          indexLabel: '12',
          name: 'RR Command OS Launcher',
          tagline: 'Cyberpunk Sci-Fi HUD & Custom Tool Suite',
          categoryLabel: 'Security & Power',
          platformNote: 'Android & Web · Sci-Fi HUD',
          sizeNote: '25.0 MB',
          authenticBadge: 'Sci-Fi HUD',
          features: [
            'Immersive sci-fi holographic launcher interface',
            'Quick hardware RAM monitor and battery saver mode',
            'Customizable neon theme accents and sound FX',
            'Encrypted app shortcut drawer and privacy locker',
          ],
          releaseSummary:
            'Transform your device into an elite futuristic command center with real-time system widgets, secure app lockers, and neon HUD themes.',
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
        disclaimer: 'Disclaimer',
        refund: 'Refund Policy',
        terms: 'Terms of Service',
        faq: 'Corporate FAQ',
        support: 'Contact Support',
      },
      privacyTitle: 'Privacy Policy',
      privacyEffective: 'Effective Date: December 2026 · Entity: RR Tech Labs (Founder: Royal Rajawat)',
      privacySections: [
        {
          title: '1. 100% Local-First & Zero Hidden Uploads',
          body: 'RR Tech Labs applications—including JobReady CV Maker, Pure PDF Scanner & Editor, Royal Calculator Vault, BillBook GST & Udhaar Khata, and our web 3D Studio—process documents, resumes, ledgers, and custom previews strictly on your device. There are zero hidden background data uploads, zero silent tracking pixels, and zero cloud harvesting of your personal files.',
        },
        {
          title: '2. User-Controlled Contact Inquiries',
          body: 'We only receive information you deliberately choose to send through WhatsApp, Telegram, Instagram, or Email (royalrajawat247@gmail.com). Project briefs, custom ideas, and support messages are composed locally on your device and dispatched only after you tap Send.',
        },
        {
          title: '3. Permissions & Local Browser Memory',
          body: 'Camera and local storage permissions requested by utility apps are used solely to capture, encrypt, and export files you explicitly select. Any .glb model or preference saved in our web studio remains locally in your browser memory or localStorage.',
        },
        {
          title: '4. Data Inquiries & Grievance Contact',
          body: 'For privacy verification, store compliance audits, or data inquiries, contact our Digital-First Software Studio • India (Global Operations) via official email at royalrajawat247@gmail.com.',
        },
      ],
      disclaimerTitle: 'Disclaimer',
      disclaimerUpdated: 'Updated: December 2026 · Independent Software & Custom Web/App Studio',
      disclaimerSections: [
        {
          title: '1. Independent Studio Identity',
          body: 'RR Tech Labs is an independent software, mobile utility, and custom 3D web/app engineering studio founded by Royal Rajawat. We are not affiliated with, endorsed by, or operating as any government department, bank, or third-party app platform unless explicitly stated.',
        },
        {
          title: '2. Illustrative Previews & Sample Timelines',
          body: 'Interactive 3D previews, demo screens, scope builders, and turnaround estimates shown on this website are illustrative only to help clients understand capabilities. Final features, delivery schedules, pricing, and deliverables become binding only after a mutually agreed written order scope.',
        },
        {
          title: '3. External Links & Third-Party Services',
          body: 'Official links to WhatsApp, Telegram, Instagram, Email clients, and hosted web apps open external services subject to their respective terms and privacy policies. Users remain responsible for verifying any official government notices or financial filings on primary authority portals.',
        },
      ],
      refundTitle: 'Refund Policy',
      refundUpdated: 'Updated: December 2026 · Clear Milestone-Based Project Terms',
      refundSections: [
        {
          title: '1. 50% Advance Milestone Start',
          body: 'Custom website, 3D showcase, and mobile app development begins once the project scope is confirmed in writing and the 50% advance milestone payment is received. This covers dedicated architecture, UI/UX design, and engineering allocation.',
        },
        {
          title: '2. Revision Window Before Final Handover',
          body: 'Before final deployment or source code handover, clients receive a working live preview link directly on their phone to test layout, speed, and functionality. Reasonable agreed revisions within the confirmed scope are completed during this review window before the remaining 50% balance is due.',
        },
        {
          title: '3. Non-Refundable Terms After Delivery',
          body: 'Once custom source code, private repository access, production builds, or live deployment handovers are delivered to the client, the project fee is strictly non-refundable. If a project is paused by the client before work commences, refund eligibility is reviewed based strictly on unstarted milestone hours.',
        },
        {
          title: '4. Billing & Milestone Support',
          body: 'For milestone clarifications, invoice copies, or project scope adjustments before handover, reach our official support desk at royalrajawat247@gmail.com.',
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
      'not-found': 'पेज नहीं मिला',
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
        mystic: 'रहस्यमय व अंतरिक्ष',
        office: 'कार्यालय व करियर',
        finance: 'वित्त व मर्चेंट',
        security: 'सुरक्षा व पावर',
        games: 'गेम्स व मीडिया',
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
        heading: 'स्टोर टेलीमेट्री व डाउनलोड काउंटर',
        subtitle: 'सभी 8 ऑफलाइन ऐप्स के लाइव लॉन्च, व्यूज़, स्लाइड प्रीव्यू व शेयर',
        liveLabel: 'लाइव सिंक',
        syncingLabel: 'सिंक हो रहा है...',
        offlineLabel: 'लोकल मोड',
        totalDownloads: 'डाउनलोड',
        totalViews: 'स्टोर व्यूज़',
        totalUsage: 'कुल इंटरैक्शन',
        totalShares: 'कुल शेयर',
        totalSlides: 'स्लाइड प्रीव्यू',
        downloadsShort: 'डाउनलोड',
        viewsShort: 'व्यूज़',
        usageShort: 'कुल',
        sharesShort: 'शेयर',
        slidesShort: 'स्लाइड',
        filterAll: 'सभी',
        filterLive: 'लाइव',
        filterUpcoming: 'आगामी',
        sortCatalog: 'क्रम',
        sortDownloads: 'डाउनलोड',
        sortEngagement: 'सक्रियता',
        topAppLabel: 'सर्वाधिक सक्रिय',
        statusLive: 'लाइव',
        statusSoon: 'जल्द',
        catalogBreakdown: 'प्रत्येक ऐप का टेलीमेट्री विवरण',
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
          name: 'RR Digital Seva',
          tagline: 'सरकारी योजना व नागरिक सेवा पोर्टल',
          categoryLabel: 'नागरिक सेवाएं',
          platformNote: 'Web & PWA · लाइव सेवा डेस्क',
          sizeNote: '12.4 MB',
          authenticBadge: 'लाइव पोर्टल',
          features: [
            'केंद्रीय और राज्यीय Sarkari Yojana योजनाओं का स्टेटस ट्रैकर',
            'आधार, पैन और राशन कार्ड के लिए ऑफलाइन दस्तावेज़ चेकलिस्ट',
            '1-टैप सहायक के साथ द्विभाषी हिंदी और अंग्रेजी मार्गदर्शन',
            'बिना बिचौलियों के शून्य डेटा संग्रह वाला सुरक्षित लोकल स्टोरेज',
          ],
          releaseSummary:
            'सरकारी कल्याणकारी योजनाओं, डिजिटल दस्तावेज़ सहायता और पात्रता जांच तक पारदर्शी पहुंच प्रदान करना।',
        },
        app5: {
          id: 'app5',
          indexLabel: '05',
          name: 'Royal Ludo: Apex Edition',
          tagline: '3D बोर्ड गेम व मल्टीप्लेयर पास-एंड-प्ले',
          categoryLabel: '3D बोर्ड गेम',
          platformNote: 'Android & Web · जल्द आ रहा है',
          sizeNote: '34.2 MB',
          authenticBadge: 'जल्द आ रहा है',
          features: [
            'इमर्सिव 3D भौतिकी पासा रोल और स्मूथ गोटी स्लाइडिंग',
            'बिना इंटरनेट 4 खिलाड़ियों तक लोकल पास-एंड-प्ले',
            'शानदार रॉयल गोल्ड और AMOLED नियॉन साइबरपंक बोर्ड्स',
            'शून्य विज्ञापन या व्यवधान वाले मैच सीक्वेंस',
          ],
          releaseSummary:
            '3D WebGL भौतिकी, शानदार बोर्ड स्किन और सहज ऑफलाइन मल्टीप्लेयर सत्रों के साथ पारंपरिक बोर्ड गेम का नया रूप।',
        },
        app6: {
          id: 'app6',
          indexLabel: '06',
          name: 'AstroVani: Desi Tarot & Kundli AI',
          tagline: 'वैदिक कुंडली चार्ट व ऑफलाइन ज्योतिष अंतर्दृष्टि',
          categoryLabel: 'ज्योतिष व अंतर्दृष्टि',
          platformNote: 'Android & Web · जल्द आ रहा है',
          sizeNote: '22.8 MB',
          authenticBadge: 'जल्द आ रहा है',
          features: [
            'सटीक वैदिक जन्म कुंडली और दशा गणना',
            'दैनिक व्यक्तिगत राशिफल और टैरो कार्ड ड्रा',
            '100% ऑफलाइन पंचांग डेटा सुरक्षा',
            'हिंदी, संस्कृत और अंग्रेजी में द्विभाषी भविष्यवाणियां',
          ],
          releaseSummary:
            'हाई-स्पीड स्थानीय गणितीय एल्गोरिदम द्वारा संचालित ज्योतिषीय अंतर्दृष्टि, कुंडली मिलान और दैनिक राशिफल मार्गदर्शन।',
        },
        app7: {
          id: 'app7',
          indexLabel: '07',
          name: 'RR QuickTools Hub',
          tagline: 'ऑफलाइन यूटिलिटीज, QR स्कैनर व फाइल कम्प्रेसर',
          categoryLabel: 'मल्टी-यूटिलिटी टूलकिट',
          platformNote: 'Android & Web · जल्द आ रहा है',
          sizeNote: '15.6 MB',
          authenticBadge: 'जल्द आ रहा है',
          features: [
            'सुपर-फास्ट QR कोड और बारकोड स्कैनर',
            'बैच इमेज कम्प्रेसर और फॉर्मेट कन्वर्टर',
            'यूनिट कन्वर्टर, फाइनेंशियल GST और EMI कैलकुलेटर',
            'लाइटवेट नेटिव मॉड्यूल के साथ शून्य बैटरी खपत',
          ],
          releaseSummary:
            'शून्य ब्लोटवेयर और बैकग्राउंड बैटरी खपत के बिना एक ही अति-तेज़ ऑफलाइन एप्लिकेशन में पैक सभी आवश्यक दैनिक डिजिटल यूटिलिटीज।',
        },
        app8: {
          id: 'app8',
          indexLabel: '08',
          name: 'Free UPI Payment Soundbox',
          tagline: 'इंस्टेंट QR ऑडियो अलर्ट व मर्चेंट रिसीवर',
          categoryLabel: 'वित्त व मर्चेंट',
          platformNote: 'Android & Web · ऑडियो DSP',
          sizeNote: '11.8 MB',
          authenticBadge: 'शून्य कमीशन',
          features: [
            'आने वाले UPI भुगतानों के लिए त्वरित वॉइस कन्फर्मेशन',
            'दुकानों और मर्चेंट के लिए डायनेमिक QR कोड जनरेशन',
            'ऑफलाइन SQLite बैकअप के साथ दैनिक कलेक्शन लेजर',
            'शून्य गेटवे कमीशन या छिपे हुए ट्रांजैक्शन शुल्क',
          ],
          releaseSummary:
            'त्वरित वॉइस पेमेंट अलर्ट और शून्य-शुल्क QR कलेक्शन ट्रैकिंग के साथ रिटेल दुकानों और स्ट्रीट मर्चेंट को सशक्त बनाएं।',
        },
        app9: {
          id: 'app9',
          indexLabel: '09',
          name: 'GST & Udhaar Khata Ledger',
          tagline: 'मर्चेंट क्रेडिट बुक व टैक्स कैलकुलेटर सुइट',
          categoryLabel: 'वित्त व मर्चेंट',
          platformNote: 'Android & Web · 100% ऑफलाइन',
          sizeNote: '16.5 MB',
          authenticBadge: '100% ऑफलाइन',
          features: [
            'WhatsApp रिमाइंडर के साथ कस्टमर क्रेडिट (उधार) ट्रैकिंग',
            'स्वचालित GST चालान जनरेशन और टैक्स सारांश रिपोर्ट',
            'पासवर्ड लॉक के साथ लोकल-फर्स्ट SQLite एन्क्रिप्शन',
            'क्लाउड सिंकिंग के बिना तुरंत PDF स्टेटमेंट एक्सपोर्ट करें',
          ],
          releaseSummary:
            'भारतीय MSME के लिए दैनिक नकदी प्रवाह और ग्राहक क्रेडिट को सुरक्षित रूप से प्रबंधित करने के लिए डिज़ाइन किया गया व्यापक बिजनेस लेजर और टैक्स सहायक।',
        },
        app10: {
          id: 'app10',
          indexLabel: '10',
          name: 'Royal Block Blast 3D',
          tagline: 'इमर्सिव पहेली गेम व ब्रेन टीज़र',
          categoryLabel: 'गेम्स व मीडिया',
          platformNote: 'Android & Web · 60 FPS WebGL',
          sizeNote: '28.4 MB',
          authenticBadge: '60 FPS WebGL',
          features: [
            'स्मूथ 3D फिजिक्स ब्लॉक प्लेसमेंट और चमकते पार्टिकल FX',
            'शून्य बैनर विज्ञापनों के साथ अंतहीन ऑफलाइन पहेली मोड',
            'साइबरपंक नियॉन डार्क थीम और संतोषजनक ऑडियो फीडबैक',
            'डिवाइस पर सुरक्षित रूप से संग्रहीत लोकल हाई-स्कोर वॉल्ट',
          ],
          releaseSummary:
            'मक्खन जैसी चिकनी 60 FPS WebGL एनिमेशन और शून्य दखल देने वाले विज्ञापनों वाला व्यसनी 3D ब्लॉक मिलान पहेली गेम।',
        },
        app11: {
          id: 'app11',
          indexLabel: '11',
          name: 'MusiAmp Offline Music Player',
          tagline: 'ऑडियोफाइल इक्वलाइजऱ व लोकल FLAC प्लेयर',
          categoryLabel: 'गेम्स व मीडिया',
          platformNote: 'Android & Web · वेब ऑडियो DSP',
          sizeNote: '19.8 MB',
          authenticBadge: 'लॉसलेस ऑडियो',
          features: [
            'लॉसलेस FLAC, WAV और MP3 लोकल ऑडियो प्लेबैक',
            'स्पेशियल बास बूस्ट के साथ 10-बैंड ग्राफिक इक्वलाइजऱ',
            'रीयल-टाइम 60 FPS हार्डवेयर फ्रीक्वेंसी स्पेक्ट्रम विजुअलाइज़र',
            'शून्य क्लाउड स्ट्रीमिंग बैटरी खपत या सब्सक्रिप्शन लॉक',
          ],
          releaseSummary:
            'पेशेवर ऑडियो DSP इक्वलाइजेशन और रीयल-टाइम WebGL फ्रीक्वेंसी स्पेक्ट्रम के साथ इंजीनियर किया गया उच्च-निष्ठा ऑफलाइन संगीत प्लेयर।',
        },
        app12: {
          id: 'app12',
          indexLabel: '12',
          name: 'RR Command OS Launcher',
          tagline: 'साइबरपंक Sci-Fi HUD व कस्टम टूल सुइट',
          categoryLabel: 'सुरक्षा व पावर',
          platformNote: 'Android & Web · Sci-Fi HUD',
          sizeNote: '25.0 MB',
          authenticBadge: 'Sci-Fi HUD',
          features: [
            'इमर्सिव Sci-Fi होलोग्राफिक लॉन्चर इंटरफ़ेस',
            'त्वरित हार्डवेयर RAM मॉनिटर और बैटरी सेवर मोड',
            'कस्टमाइज़ करने योग्य नियॉन थीम और साउंड FX',
            'एन्क्रिप्टेड ऐप शॉर्टकट ड्रॉअर और गोपनीयता लॉकर',
          ],
          releaseSummary:
            'रीयल-टाइम सिस्टम विजेट, सुरक्षित ऐप लॉकर और नियॉन HUD थीम के साथ अपने डिवाइस को एक कुलीन भविष्य के कमांड सेंटर में बदलें।',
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
        disclaimer: 'अस्वीकरण',
        refund: 'रिफंड नीति',
        terms: 'सेवा की शर्तें',
        faq: 'सामान्य प्रश्न (FAQ)',
        support: 'संपर्क सहायता',
      },
      privacyTitle: 'गोपनीयता नीति (Privacy Policy)',
      privacyEffective: 'प्रभावी तिथि: दिसंबर 2026 · संस्था: RR Tech Labs (संस्थापक: रॉयल राजावत)',
      privacySections: [
        {
          title: '1. 100% लोकल-फर्स्ट और शून्य गुप्त डेटा अपलोड',
          body: 'RR Tech Labs के ऐप्स—JobReady CV Maker, Pure PDF Scanner & Editor, Royal Calculator Vault, BillBook GST और हमारा वेब 3D स्टूडियो—सभी दस्तावेज़ और प्रीव्यू सीधे आपके डिवाइस पर प्रोसेस करते हैं। कोई भी गुप्त डेटा अपलोड या बैकग्राउंड ट्रैकिंग नहीं होती।',
        },
        {
          title: '2. उपयोगकर्ता-नियंत्रित संपर्क पूछताछ',
          body: 'हमें केवल वही जानकारी प्राप्त होती है जिसे आप स्वयं WhatsApp, Telegram, Instagram या ईमेल (royalrajawat247@gmail.com) द्वारा भेजना चुनते हैं।',
        },
        {
          title: '3. अनुमतियाँ और लोकल ब्राउज़र मेमोरी',
          body: 'कैमरा और लोकल स्टोरेज अनुमतियाँ केवल आपके द्वारा चुनी गई फ़ाइलों को स्कैन, एन्क्रिप्ट और एक्सपोर्ट करने के लिए उपयोग होती हैं। 3D मॉडल स्टूडियो में अपलोड की गई फ़ाइलें केवल आपके ब्राउज़र में ही प्रोसेस होती हैं।',
        },
        {
          title: '4. गोपनीयता पूछताछ व शिकायत संपर्क',
          body: 'सत्यापन या डेटा संबंधी पूछताछ के लिए डिजिटल-फर्स्ट सॉफ़्टवेयर स्टूडियो • भारत (वैश्विक संचालन) से आधिकारिक ईमेल royalrajawat247@gmail.com पर संपर्क करें।',
        },
      ],
      disclaimerTitle: 'अस्वीकरण (Disclaimer)',
      disclaimerUpdated: 'अपडेटेड: दिसंबर 2026 · स्वतंत्र सॉफ़्टवेयर एवं कस्टम वेब/ऐप स्टूडियो',
      disclaimerSections: [
        {
          title: '1. स्वतंत्र स्टूडियो पहचान',
          body: 'RR Tech Labs, रॉयल राजावत द्वारा स्थापित एक स्वतंत्र सॉफ़्टवेयर और कस्टम 3D वेब/ऐप स्टूडियो है। हम किसी सरकारी विभाग, बैंक या थर्ड-पार्टी प्लेटफ़ॉर्म से संबद्ध नहीं हैं।',
        },
        {
          title: '2. उदाहरणात्मक प्रीव्यू और अनुमानित समय',
          body: 'इस वेबसाइट पर दिखाए गए सभी 3D प्रीव्यू, सैंपल डिज़ाइन और अनुमानित समय केवल समझाने हेतु हैं। अंतिम फीचर, कीमत और डिलीवरी तारीख केवल लिखित ऑर्डर स्कोप तय होने के बाद मान्य होती है।',
        },
        {
          title: '3. बाहरी लिंक और सेवाएँ',
          body: 'WhatsApp, Telegram, Instagram, ईमेल और लाइव वेब ऐप्स के लिंक अपनी-अपनी नीतियों के अधीन खुलते हैं।',
        },
      ],
      refundTitle: 'रिफंड नीति (Refund Policy)',
      refundUpdated: 'अपडेटेड: दिसंबर 2026 · स्पष्ट माइलस्टोन भुगतान नियम',
      refundSections: [
        {
          title: '1. 50% एडवांस के साथ शुरुआत',
          body: 'लिखित प्रोजेक्ट स्कोप तय होने और 50% एडवांस भुगतान मिलने के बाद डिज़ाइन व डेवलपमेंट कार्य शुरू होता है।',
        },
        {
          title: '2. फाइनल हैंडओवर से पहले संशोधन विंडो',
          body: 'फाइनल डिलीवरी से पहले आपको अपने फोन पर लाइव प्रीव्यू लिंक दिया जाता है ताकि आप स्कोप के अनुसार ज़रूरी सुधार करवा सकें। इसके बाद ही शेष 50% भुगतान देय होता है।',
        },
        {
          title: '3. लाइव डिलीवरी के बाद नॉन-रिफंडेबल नियम',
          body: 'कस्टम सोर्स कोड, बिल्ड या लाइव डिलीवरी हैंडओवर हो जाने के बाद भुगतान पूरी तरह नॉन-रिफंडेबल (गैर-वापसी योग्य) होगा।',
        },
        {
          title: '4. बिलिंग व माइलस्टोन सहायता',
          body: 'किसी भी भुगतान या माइलस्टोन प्रश्न के लिए आधिकारिक ईमेल royalrajawat247@gmail.com पर संपर्क करें।',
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
