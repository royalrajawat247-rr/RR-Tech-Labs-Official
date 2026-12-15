export interface ConciergeAction {
  label: string;
  href: string;
  isExternal?: boolean;
}

export interface ConciergeReply {
  text: string;
  action?: ConciergeAction;
}

export const CONCIERGE_CHIPS = [
  'What is PurePDF?',
  'What is JobReady CV?',
  'What is Royal Vault?',
  'Order Custom Website / App',
] as const;

export function resolveConciergeReply(rawQuery: string): ConciergeReply {
  const q = rawQuery.trim().toLowerCase();

  if (q === 'what is purepdf?' || q.includes('purepdf') || q.includes('pure pdf') || q.includes('scanner')) {
    return {
      text: 'Pure PDF Scanner & Editor is our 100% offline document scanner & locker: automatic perspective warp & shadow removal, multi-page PDF merge/reorder, lossless compression, and an on-device PIN locker with zero cloud uploads.',
      action: {
        label: 'Open PurePDF',
        href: 'https://purepdf-offline-pdf-scan-72f70.web.app/',
        isExternal: true,
      },
    };
  }

  if (
    q === 'what is jobready cv?' ||
    q.includes('jobready') ||
    q.includes('resume') ||
    q.includes('cv') ||
    q.includes('ats')
  ) {
    return {
      text: 'JobReady CV Maker is our offline-capable AI ATS Resume Builder with zero watermarks: real-time ATS keyword compatibility scoring, crisp executive templates, bullet impact guidance, and instant vector PDF export stored privately on your device.',
      action: {
        label: 'Open JobReady',
        href: 'https://jobready-resume-cv-maker.web.app/',
        isExternal: true,
      },
    };
  }

  if (
    q === 'what is royal vault?' ||
    q.includes('royal vault') ||
    q.includes('calculator') ||
    q.includes('locker') ||
    q.includes('vault')
  ) {
    return {
      text: 'Royal Calculator Vault is our Dual-Layer Privacy Vault: a full scientific calculator on the surface backed by dual-PIN architecture, an isolated decoy vault space, AES-encrypted media & notes, and instant auto-lock with zero background trace.',
      action: {
        label: 'Open Royal Vault',
        href: 'https://calculator-royal-vault.web.app/',
        isExternal: true,
      },
    };
  }

  if (
    q === 'order custom website / app' ||
    q.includes('order') ||
    q.includes('custom') ||
    q.includes('hire') ||
    q.includes('website') ||
    q.includes('contact') ||
    q.includes('founder') ||
    q.includes('email')
  ) {
    return {
      text: 'RR Tech Labs builds custom 3D interactive WebGL websites, offline-first Android & web utility apps, and next-gen UI/UX systems directly with Founder Royal Rajawat. Tap below to send your project requirements.',
      action: {
        label: 'Email royalrajawat247@gmail.com',
        href: 'mailto:royalrajawat247@gmail.com?subject=Custom%20Website%20%2F%20App%20Order%20-%20RR%20Tech%20Labs',
        isExternal: false,
      },
    };
  }

  return {
    text: 'Thanks for reaching out! Explore our 4 flagship offline apps in the Apps tab — JobReady CV Maker, Pure PDF Scanner & Editor, Royal Calculator Vault, and MusiAmp: 3D Offline Music & Bass Pro — or tap below to email Founder Royal Rajawat at royalrajawat247@gmail.com.',
    action: {
      label: 'Email royalrajawat247@gmail.com',
      href: 'mailto:royalrajawat247@gmail.com?subject=RR%20Tech%20Labs%20Inquiry',
      isExternal: false,
    },
  };
}
