import type { CSSProperties } from 'react';

export interface BizVisualDescriptor {
  kind: 'photo' | 'procedural';
  src?: string;
  objectPosition?: string;
  transform?: string;
  transformOrigin?: string;
  title?: string;
  subtitle?: string;
  accent?: string;
  secondary?: string;
  glyph?: string;
}

const IMG = {
  electronicsShowroom: '/src/assets/images/pkg_electronics_showroom_1798817967885.jpg',
  ganCharger: '/src/assets/images/pkg_prod_gan_charger_1798817967593.jpg',
  ancEarbuds: '/src/assets/images/pkg_prod_anc_earbuds_1798817969099.jpg',
  powerbankCable: '/src/assets/images/pkg_prod_powerbank_cable_1798817968462.jpg',
  clinicLobby: '/src/assets/images/pkg_clinic_academy_lobby_1798817969079.jpg',
  walnutDesk: '/src/assets/images/pkg_walnut_desk_studio_1798817965738.jpg',
  kiranaSweets: '/src/assets/images/biz_kirana_sweets_1798818408954.jpg',
  salonGym: '/src/assets/images/biz_salon_gym_1798818408039.jpg',
  clothingBoutique: '/src/assets/images/biz_clothing_boutique_1798818410642.jpg',
  restaurantCafe: '/src/assets/images/biz_restaurant_cafe_1798818410623.jpg',
  jewelleryGold: '/src/assets/images/biz_jewellery_gold_1798818410078.jpg',
  autoServiceBay: '/src/assets/images/biz_auto_service_bay_1798818410667.jpg',
  glassVilla: '/src/assets/images/studio_glass_villa_1797274324764.jpg',
  corpLobby: '/src/assets/images/corp_executive_lobby_1797274639278.jpg',
  hqTower: '/src/assets/images/corp_tower_hq_1797274639564.jpg',
  studioMonitor: '/src/assets/images/pkg_studio_monitor_1798447922045.jpg',
  explodedPhone: '/src/assets/images/studio_exploded_phone_1797274311877.jpg',
  studioHq: '/src/assets/images/studio_hq_architecture_1796537135295.jpg',
  tourbillonWatch: '/src/assets/images/studio_tourbillon_watch_1797274324172.jpg',
  v8Engine: '/src/assets/images/studio_v8_engine_1797274312758.jpg',
  cyberDrone: '/src/assets/images/studio_cyber_drone_1797274324493.jpg',
  securityVault: '/src/assets/images/corp_security_vault_1797274641151.jpg',
} as const;

const BIZ_VISUAL_MAP: Record<string, BizVisualDescriptor> = {
  // 1. Electronics & Mobile
  'electronics-hero': { kind: 'photo', src: IMG.electronicsShowroom, objectPosition: 'center center' },
  'el-charger': { kind: 'photo', src: IMG.ganCharger, objectPosition: 'center center' },
  'el-earbuds': { kind: 'photo', src: IMG.ancEarbuds, objectPosition: 'center center' },
  'el-powerbank': {
    kind: 'photo',
    src: IMG.powerbankCable,
    transform: 'scale(1.68)',
    transformOrigin: '16% 52%',
  },
  'el-cable': {
    kind: 'photo',
    src: IMG.powerbankCable,
    transform: 'scale(1.85)',
    transformOrigin: '88% 58%',
  },

  // 2. Clinic & Coaching
  'clinic-hero': { kind: 'photo', src: IMG.clinicLobby, objectPosition: 'center center' },
  'cc-consult': { kind: 'photo', src: IMG.clinicLobby, transform: 'scale(1.45)', transformOrigin: '24% 48%' },
  'cc-batch': { kind: 'photo', src: IMG.walnutDesk, transform: 'scale(1.2)', transformOrigin: '50% 45%' },
  'cc-test': { kind: 'photo', src: IMG.clinicLobby, transform: 'scale(1.55)', transformOrigin: '78% 42%' },
  'cc-mentor': { kind: 'photo', src: IMG.corpLobby, transform: 'scale(1.25)', transformOrigin: '45% 50%' },

  // 3. Kirana & Sweets
  'kirana-hero': { kind: 'photo', src: IMG.kiranaSweets, objectPosition: 'center center' },
  'ks-rice': { kind: 'photo', src: IMG.kiranaSweets, transform: 'scale(1.6)', transformOrigin: '18% 60%' },
  'ks-kaju': { kind: 'photo', src: IMG.kiranaSweets, transform: 'scale(1.65)', transformOrigin: '50% 56%' },
  'ks-ghee': { kind: 'photo', src: IMG.kiranaSweets, transform: 'scale(1.7)', transformOrigin: '82% 48%' },
  'ks-giftbox': { kind: 'photo', src: IMG.kiranaSweets, transform: 'scale(1.4)', transformOrigin: '60% 35%' },

  // 4. Salon & Gym
  'salon-hero': { kind: 'photo', src: IMG.salonGym, objectPosition: 'center center' },
  'sg-haircut': { kind: 'photo', src: IMG.salonGym, transform: 'scale(1.6)', transformOrigin: '24% 46%' },
  'sg-facial': { kind: 'photo', src: IMG.salonGym, transform: 'scale(1.6)', transformOrigin: '52% 42%' },
  'sg-gym': { kind: 'photo', src: IMG.salonGym, transform: 'scale(1.55)', transformOrigin: '82% 60%' },
  'sg-pt': { kind: 'photo', src: IMG.salonGym, transform: 'scale(1.38)', transformOrigin: '68% 36%' },

  // 5. Clothing & Boutique
  'clothing-hero': { kind: 'photo', src: IMG.clothingBoutique, objectPosition: 'center center' },
  'cb-kurta': { kind: 'photo', src: IMG.clothingBoutique, transform: 'scale(1.6)', transformOrigin: '22% 46%' },
  'cb-jeans': { kind: 'photo', src: IMG.clothingBoutique, transform: 'scale(1.65)', transformOrigin: '48% 62%' },
  'cb-saree': { kind: 'photo', src: IMG.clothingBoutique, transform: 'scale(1.6)', transformOrigin: '76% 42%' },
  'cb-kids': { kind: 'photo', src: IMG.clothingBoutique, transform: 'scale(1.45)', transformOrigin: '36% 32%' },

  // 6. Restaurant, Cafe & Tiffin
  'food-hero': { kind: 'photo', src: IMG.restaurantCafe, objectPosition: 'center center' },
  'rc-thali': { kind: 'photo', src: IMG.restaurantCafe, transform: 'scale(1.65)', transformOrigin: '24% 58%' },
  'rc-paneer': { kind: 'photo', src: IMG.restaurantCafe, transform: 'scale(1.7)', transformOrigin: '55% 56%' },
  'rc-coffee': { kind: 'photo', src: IMG.restaurantCafe, transform: 'scale(1.75)', transformOrigin: '84% 42%' },
  'rc-tiffin': { kind: 'photo', src: IMG.restaurantCafe, transform: 'scale(1.35)', transformOrigin: '42% 38%' },

  // 7. Jewellery & Gold Shop
  'jewellery-hero': { kind: 'photo', src: IMG.jewelleryGold, objectPosition: 'center center' },
  'jg-earrings': { kind: 'photo', src: IMG.jewelleryGold, transform: 'scale(1.7)', transformOrigin: '22% 52%' },
  'jg-payal': { kind: 'photo', src: IMG.jewelleryGold, transform: 'scale(1.65)', transformOrigin: '80% 58%' },
  'jg-ring': { kind: 'photo', src: IMG.jewelleryGold, transform: 'scale(1.75)', transformOrigin: '50% 56%' },
  'jg-choker': { kind: 'photo', src: IMG.jewelleryGold, transform: 'scale(1.42)', transformOrigin: '48% 36%' },

  // 8. Hardware & Building Material (1024x1024 procedural studio-lit canvas)
  'hardware-hero': {
    kind: 'procedural',
    title: 'HARDWARE HUB',
    subtitle: 'Cement • Paint • Power Tools',
    accent: '#94A3B8',
    secondary: '#F59E0B',
    glyph: 'HW',
  },
  'hw-cement': {
    kind: 'procedural',
    title: 'PPC 50KG',
    subtitle: 'Structural Grade',
    accent: '#64748B',
    secondary: '#E2E8F0',
    glyph: '50',
  },
  'hw-paint': {
    kind: 'procedural',
    title: 'EMULSION 10L',
    subtitle: 'Matte Exterior',
    accent: '#38BDF8',
    secondary: '#E0F2FE',
    glyph: '10L',
  },
  'hw-lock': {
    kind: 'procedural',
    title: 'BRASS LOCK',
    subtitle: 'Heavy Mortise',
    accent: '#D97706',
    secondary: '#FEF3C7',
    glyph: 'LK',
  },
  'hw-grinder': {
    kind: 'procedural',
    title: '850W PRO',
    subtitle: 'Copper Motor',
    accent: '#F97316',
    secondary: '#FED7AA',
    glyph: '850',
  },

  // 9. Medical Store & Pharmacy (1024x1024 procedural studio-lit canvas)
  'medical-hero': {
    kind: 'procedural',
    title: 'PHARMA CARE',
    subtitle: 'Verified Medicines & Devices',
    accent: '#2DD4BF',
    secondary: '#CCFBF1',
    glyph: 'RX',
  },
  'mp-bp': {
    kind: 'procedural',
    title: 'BP MONITOR',
    subtitle: 'Auto-Cuff Digital',
    accent: '#14B8A6',
    secondary: '#99F6E4',
    glyph: 'BP',
  },
  'mp-thermo': {
    kind: 'procedural',
    title: 'IR SCAN',
    subtitle: '1s Contactless',
    accent: '#0EA5E9',
    secondary: '#BAE6FD',
    glyph: '37°',
  },
  'mp-firstaid': {
    kind: 'procedural',
    title: 'FIRST AID',
    subtitle: '24 Care Items',
    accent: '#F43F5E',
    secondary: '#FECDD3',
    glyph: '+',
  },
  'mp-protein': {
    kind: 'procedural',
    title: 'WHEY 1KG',
    subtitle: 'Sealed Authenticity',
    accent: '#10B981',
    secondary: '#A7F3D0',
    glyph: '1KG',
  },

  // 10. Auto Repair & Bike/Car Accessories
  'auto-hero': { kind: 'photo', src: IMG.autoServiceBay, objectPosition: 'center center' },
  'ar-bike': { kind: 'photo', src: IMG.autoServiceBay, transform: 'scale(1.6)', transformOrigin: '24% 56%' },
  'ar-tyre': { kind: 'photo', src: IMG.autoServiceBay, transform: 'scale(1.7)', transformOrigin: '78% 66%' },
  'ar-led': { kind: 'photo', src: IMG.autoServiceBay, transform: 'scale(1.75)', transformOrigin: '50% 42%' },
  'ar-car': { kind: 'photo', src: IMG.v8Engine, objectPosition: 'center center' },

  // 11. Real Estate & Property Dealer
  'realestate-hero': { kind: 'photo', src: IMG.glassVilla, objectPosition: 'center center' },
  're-plot': { kind: 'photo', src: IMG.studioHq, transform: 'scale(1.25)', transformOrigin: '50% 55%' },
  're-flat': { kind: 'photo', src: IMG.hqTower, objectPosition: 'center center' },
  're-shop': { kind: 'photo', src: IMG.corpLobby, objectPosition: 'center center' },
  're-rent': { kind: 'photo', src: IMG.glassVilla, transform: 'scale(1.45)', transformOrigin: '62% 52%' },

  // 12. Photography, DJ & Event Booking (studio drone + 1024x1024 procedural studio cards)
  'events-hero': {
    kind: 'procedural',
    title: 'EVENTS & DJ',
    subtitle: 'Wedding • Reels • Pro Sound',
    accent: '#E879F9',
    secondary: '#38BDF8',
    glyph: '4K',
  },
  'pe-prewed': { kind: 'photo', src: IMG.cyberDrone, objectPosition: 'center center' },
  'pe-reels': {
    kind: 'procedural',
    title: 'REEL EDIT',
    subtitle: '3 Vertical Cuts',
    accent: '#EC4899',
    secondary: '#FBCFE8',
    glyph: '9:16',
  },
  'pe-dj': {
    kind: 'procedural',
    title: 'PRO SOUND',
    subtitle: 'Dual Bass Rig',
    accent: '#A855F7',
    secondary: '#38BDF8',
    glyph: 'DJ',
  },
  'pe-album': {
    kind: 'procedural',
    title: '4K ALBUM',
    subtitle: 'Hardcover Suite',
    accent: '#F59E0B',
    secondary: '#FEF3C7',
    glyph: 'HD',
  },

  // 13. Custom Business
  'custom-hero': { kind: 'photo', src: IMG.studioMonitor, objectPosition: 'center center' },
  'cu-starter': { kind: 'photo', src: IMG.explodedPhone, objectPosition: 'center center' },
  'cu-standard': { kind: 'photo', src: IMG.tourbillonWatch, objectPosition: 'center center' },
  'cu-priority': { kind: 'photo', src: IMG.securityVault, objectPosition: 'center center' },
  'cu-annual': { kind: 'photo', src: IMG.walnutDesk, objectPosition: 'center center' },
};

const PROCEDURAL_CACHE = new Map<string, string>();

function renderProceduralStudioPng(key: string, desc: BizVisualDescriptor): string {
  const cached = PROCEDURAL_CACHE.get(key);
  if (cached) return cached;
  if (typeof document === 'undefined') return '';

  const size = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  const accent = desc.accent ?? '#38BDF8';
  const secondary = desc.secondary ?? '#E2E8F0';

  // Deep studio stage backdrop
  const bg = ctx.createRadialGradient(size * 0.5, size * 0.34, 60, size * 0.5, size * 0.52, size * 0.78);
  bg.addColorStop(0, '#1e2433');
  bg.addColorStop(0.55, '#0b0f18');
  bg.addColorStop(1, '#03050a');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, size, size);

  // Subtle architectural light sweep
  const sweep = ctx.createLinearGradient(0, 0, size, size);
  sweep.addColorStop(0, `${accent}30`);
  sweep.addColorStop(0.45, 'rgba(255,255,255,0.03)');
  sweep.addColorStop(1, `${secondary}1f`);
  ctx.fillStyle = sweep;
  ctx.fillRect(0, 0, size, size);

  // Studio floor horizon glow
  const floor = ctx.createRadialGradient(size * 0.5, size * 0.84, 30, size * 0.5, size * 0.84, size * 0.55);
  floor.addColorStop(0, `${accent}44`);
  floor.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = floor;
  ctx.fillRect(0, size * 0.5, size, size * 0.5);

  // Brushed metallic perspective grid
  ctx.strokeStyle = 'rgba(255,255,255,0.05)';
  ctx.lineWidth = 2;
  for (let i = 1; i < 8; i++) {
    const pos = (size / 8) * i;
    ctx.beginPath();
    ctx.moveTo(pos, 0);
    ctx.lineTo(pos, size);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, pos);
    ctx.lineTo(size, pos);
    ctx.stroke();
  }

  // Central glassmorphic titanium medallion
  const cx = size * 0.5;
  const cy = size * 0.44;
  const ringR = 235;

  const halo = ctx.createRadialGradient(cx, cy, ringR * 0.5, cx, cy, ringR * 1.5);
  halo.addColorStop(0, `${accent}50`);
  halo.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(cx, cy, ringR * 1.5, 0, Math.PI * 2);
  ctx.fill();

  const cardGrad = ctx.createLinearGradient(cx - ringR, cy - ringR, cx + ringR, cy + ringR);
  cardGrad.addColorStop(0, 'rgba(255,255,255,0.16)');
  cardGrad.addColorStop(0.5, 'rgba(15,23,42,0.88)');
  cardGrad.addColorStop(1, 'rgba(2,6,23,0.96)');
  ctx.fillStyle = cardGrad;
  ctx.beginPath();
  ctx.arc(cx, cy, ringR, 0, Math.PI * 2);
  ctx.fill();

  ctx.lineWidth = 8;
  const borderGrad = ctx.createLinearGradient(cx - ringR, cy - ringR, cx + ringR, cy + ringR);
  borderGrad.addColorStop(0, secondary);
  borderGrad.addColorStop(0.5, accent);
  borderGrad.addColorStop(1, 'rgba(255,255,255,0.2)');
  ctx.strokeStyle = borderGrad;
  ctx.stroke();

  // Inner specular arc
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = 'rgba(255,255,255,0.26)';
  ctx.beginPath();
  ctx.arc(cx, cy, ringR - 22, 0, Math.PI * 2);
  ctx.stroke();

  // Crisp studio typography glyph
  const glyph = (desc.glyph ?? 'RR').slice(0, 4);
  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = glyph.length >= 4 ? '800 132px system-ui, -apple-system, sans-serif' : '800 168px system-ui, -apple-system, sans-serif';
  ctx.shadowColor = `${accent}aa`;
  ctx.shadowBlur = 32;
  ctx.fillText(glyph, cx, cy + 6);
  ctx.shadowBlur = 0;

  // Title & subtitle plate at bottom
  ctx.fillStyle = '#F8FAFC';
  ctx.font = '800 62px system-ui, -apple-system, sans-serif';
  ctx.fillText(desc.title ?? 'STUDIO ITEM', cx, size * 0.78);

  ctx.fillStyle = secondary;
  ctx.font = '600 36px system-ui, -apple-system, sans-serif';
  ctx.fillText(desc.subtitle ?? 'Full HD Local Preview', cx, size * 0.855);

  // Subtle rim hairline around entire 1024 frame
  ctx.strokeStyle = 'rgba(255,255,255,0.14)';
  ctx.lineWidth = 4;
  ctx.strokeRect(20, 20, size - 40, size - 40);

  const dataUrl = canvas.toDataURL('image/png');
  PROCEDURAL_CACHE.set(key, dataUrl);
  return dataUrl;
}

export function resolveBizVisual(visualKey: string): {
  src: string;
  imgStyle: CSSProperties;
} {
  const desc = BIZ_VISUAL_MAP[visualKey] ?? {
    kind: 'procedural' as const,
    title: 'CUSTOM ITEM',
    subtitle: 'Full HD Preview',
    accent: '#38BDF8',
    secondary: '#BAE6FD',
    glyph: 'RR',
  };

  if (desc.kind === 'photo' && desc.src) {
    return {
      src: desc.src,
      imgStyle: {
        objectPosition: desc.objectPosition ?? 'center center',
        transform: desc.transform,
        transformOrigin: desc.transformOrigin ?? 'center center',
      },
    };
  }

  return {
    src: renderProceduralStudioPng(visualKey, desc),
    imgStyle: { objectPosition: 'center center' },
  };
}
