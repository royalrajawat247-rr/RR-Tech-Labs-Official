import type { LanguageCode } from '../data/i18n';
import {
  buildVerifiedAppUrl,
  INSTAGRAM_URL,
  SUPPORT_EMAIL,
  TELEGRAM_URL,
  UPCOMING_APPS,
  VERIFIED_LIVE_APPS,
  WHATSAPP_CHANNEL_URL,
} from '../data/verifiedApps';

/**
 * Formats all 6 Live Apps (with full https URLs) + 3 Coming Soon Apps +
 * official RR Tech Labs contact channels into clean WhatsApp-ready plain text.
 * Never dumps raw JSON `{ ... }`.
 */
export function buildReadableAppDirectoryText(lang: LanguageCode): string {
  const isHi = lang === 'hi';
  const header = isHi
    ? 'RR Tech Labs — आधिकारिक ऐप सूची (100% ऑफ़लाइन और सुरक्षित)'
    : 'RR Tech Labs — Official App Directory (100% Offline & Privacy-First)';

  const liveHeading = isHi ? 'सत्यापित लाइव ऐप्स (6):' : 'Verified Live Apps (6):';
  const liveLines = VERIFIED_LIVE_APPS.map((app, i) => {
    const name = isHi ? app.nameHi : app.name;
    const sub = isHi ? app.subtitleHi : app.subtitle;
    const url = buildVerifiedAppUrl(app.host);
    return `${i + 1}. ${name} (${sub}) — ${url}`;
  });

  const soonHeading = isHi ? 'जल्द आ रहे प्रोजेक्ट्स (3):' : 'Coming Soon Apps (3):';
  const soonLines = UPCOMING_APPS.map((app, i) => {
    const name = isHi ? app.nameHi : app.name;
    const sub = isHi ? app.subtitleHi : app.subtitle;
    return `${i + 1}. ${name} (${sub}) [${isHi ? 'जल्द आ रहा है' : 'Coming Soon'}]`;
  });

  const linksHeading = isHi ? 'आधिकारिक चैनल्स व सहायता:' : 'Official Channels & Support:';
  const channelLines = [
    `• Instagram: ${INSTAGRAM_URL}`,
    `• Telegram: ${TELEGRAM_URL}`,
    `• WhatsApp Channel: ${WHATSAPP_CHANNEL_URL}`,
    `• Email: ${SUPPORT_EMAIL}`,
  ];

  return [
    header,
    '',
    liveHeading,
    ...liveLines,
    '',
    soonHeading,
    ...soonLines,
    '',
    linksHeading,
    ...channelLines,
  ].join('\n');
}
