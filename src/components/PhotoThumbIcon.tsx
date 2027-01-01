import rrEmblemPng from '../assets/icons/rr-emblem.png';
import offlineCorePng from '../assets/icons/offline-core.png';
import zeroCloudPng from '../assets/icons/zero-cloud.png';
import webglEnginePng from '../assets/icons/webgl-engine.png';
import storePolicyPng from '../assets/icons/store-policy.png';
import policyPrivacyPng from '../assets/icons/policy-privacy.png';
import policyDisclaimerPng from '../assets/icons/policy-disclaimer.png';
import policyRefundPng from '../assets/icons/policy-refund.png';
import policyTermsPng from '../assets/icons/policy-terms.png';
import policyFaqPng from '../assets/icons/policy-faq.png';
import policySupportPng from '../assets/icons/policy-support.png';
import navHomePng from '../assets/icons/nav-home.png';
import navAppsPng from '../assets/icons/nav-apps.png';
import nav3dPng from '../assets/icons/nav-3d.png';
import navAboutPng from '../assets/icons/nav-about.png';
import navSettingsPng from '../assets/icons/nav-settings.png';

export type PhotoThumbKey =
  | 'brand'
  | 'home'
  | 'apps'
  | 'studio'
  | 'about'
  | 'settings'
  | 'privacy'
  | 'disclaimer'
  | 'refund'
  | 'terms'
  | 'faq'
  | 'support'
  | 'shield'
  | 'zero-cloud'
  | 'store-policy'
  | 'check'
  | 'sparkles'
  | 'quote'
  | 'offline'
  | 'webgl'
  | 'mobile'
  | 'live'
  | 'scope'
  | 'location'
  | 'backup'
  | 'invoice'
  | 'watch'
  | 'compass'
  | 'audio'
  | 'drone'
  | 'engine'
  | 'ring'
  | 'ecosystem'
  | 'vision'
  | 'catalog';

const ICON_PNG_MAP: Record<PhotoThumbKey, string> = {
  brand: rrEmblemPng,
  home: navHomePng,
  apps: navAppsPng,
  studio: nav3dPng,
  about: navAboutPng,
  settings: navSettingsPng,
  privacy: policyPrivacyPng,
  disclaimer: policyDisclaimerPng,
  refund: policyRefundPng,
  terms: policyTermsPng,
  faq: policyFaqPng,
  support: policySupportPng,
  shield: policyPrivacyPng,
  'zero-cloud': zeroCloudPng,
  'store-policy': storePolicyPng,
  check: storePolicyPng,
  sparkles: webglEnginePng,
  quote: policySupportPng,
  offline: offlineCorePng,
  webgl: webglEnginePng,
  mobile: navAppsPng,
  live: nav3dPng,
  scope: policyTermsPng,
  location: navAboutPng,
  backup: zeroCloudPng,
  invoice: policyRefundPng,
  watch: navSettingsPng,
  compass: nav3dPng,
  audio: policySupportPng,
  drone: nav3dPng,
  engine: offlineCorePng,
  ring: storePolicyPng,
  ecosystem: navAppsPng,
  vision: webglEnginePng,
  catalog: policyRefundPng,
};

interface PhotoThumbIconProps {
  icon: PhotoThumbKey;
  size?: number;
  rounded?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
  active?: boolean;
  ringColor?: string;
  className?: string;
  alt?: string;
}

const ROUNDED_CLASS: Record<NonNullable<PhotoThumbIconProps['rounded']>, string> = {
  sm: 'rounded-lg',
  md: 'rounded-lg',
  lg: 'rounded-xl',
  xl: 'rounded-xl',
  full: 'rounded-full',
};

/**
 * Pure photorealistic macro 3D studio PNG icon component.
 * Zero SVG, zero Lucide outlines, zero cartoon vectors, zero low-res canvas buffers.
 * Every icon statically ES-imports a local 1024×1024 PNG rendered with `object-cover`.
 */
export function PhotoThumbIcon({
  icon,
  size = 24,
  rounded = 'xl',
  active = false,
  ringColor,
  className = '',
  alt = '',
}: PhotoThumbIconProps) {
  const src = ICON_PNG_MAP[icon] ?? rrEmblemPng;
  const radiusClass = ROUNDED_CLASS[rounded];

  return (
    <span
      className={`relative inline-flex items-center justify-center shrink-0 overflow-hidden bg-[#0A0B0F] select-none ${radiusClass} ${className}`}
      style={{
        width: `${size}px`,
        height: `${size}px`,
        border: active && ringColor
          ? `1px solid ${ringColor}`
          : '1px solid rgba(255, 255, 255, 0.2)',
        boxShadow: active && ringColor
          ? `0 0 12px ${ringColor}55, inset 0 1px 0 rgba(255,255,255,0.28)`
          : '0 2px 6px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.18)',
      }}
      aria-hidden={alt === '' ? true : undefined}
    >
      <img
        src={src}
        alt={alt}
        width={size}
        height={size}
        decoding="async"
        className={`w-full h-full object-cover ${radiusClass} block`}
        style={{ imageRendering: 'auto' }}
      />
    </span>
  );
}
