import type { LanguageCode } from '../data/i18n';

export const DOWNLOAD_GROWTH_STORAGE_KEY = 'rr-download-growth-v1';

export interface DownloadGrowthEvent {
  appId: string;
  timestampMs: number;
}

export interface DownloadGrowthPoint {
  dateKey: string;
  label: string;
  fullDate: string;
  downloads: number;
  cumulative: number;
}

const DAY_MS = 24 * 60 * 60 * 1000;

export function formatUtcDateKey(timestampMs: number): string {
  const d = new Date(timestampMs);
  const y = d.getUTCFullYear();
  const m = String(d.getUTCMonth() + 1).padStart(2, '0');
  const day = String(d.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function formatDayLabel(timestampMs: number, lang: LanguageCode): string {
  const d = new Date(timestampMs);
  const monthNamesEn = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const monthNamesHi = ['जन', 'फर', 'मार्च', 'अप्रै', 'मई', 'जून', 'जुल', 'अग', 'सित', 'अक्टू', 'नव', 'दिस'];
  const m = d.getUTCMonth();
  const day = d.getUTCDate();
  return lang === 'hi' ? `${day} ${monthNamesHi[m]}` : `${monthNamesEn[m]} ${day}`;
}

export function formatFullDateLabel(timestampMs: number, lang: LanguageCode): string {
  const d = new Date(timestampMs);
  const fullMonthsEn = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December',
  ];
  const fullMonthsHi = [
    'जनवरी', 'फ़रवरी', 'मार्च', 'अप्रैल', 'मई', 'जून',
    'जुलाई', 'अगस्त', 'सितंबर', 'अक्टूबर', 'नवंबर', 'दिसंबर',
  ];
  const day = d.getUTCDate();
  const m = d.getUTCMonth();
  const y = d.getUTCFullYear();
  return lang === 'hi'
    ? `${day} ${fullMonthsHi[m]} ${y}`
    : `${fullMonthsEn[m]} ${day}, ${y}`;
}

export function parseDownloadGrowthEvents(raw: string | null | undefined): DownloadGrowthEvent[] {
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter(
        (item): item is DownloadGrowthEvent =>
          Boolean(item) &&
          typeof item.appId === 'string' &&
          typeof item.timestampMs === 'number' &&
          Number.isFinite(item.timestampMs) &&
          item.timestampMs > 0
      )
      .slice(-250);
  } catch {
    return [];
  }
}

/**
 * Builds a clean 7-day time-series for Recharts BarChart visualization of
 * offline app download growth over time. Ensures zero negative values and
 * reconciles today's bucket if totalDownloads exceeds logged events.
 */
export function buildDownloadGrowthSeries(
  events: readonly DownloadGrowthEvent[],
  totalDownloads: number,
  lang: LanguageCode,
  nowMs = Date.now(),
  days = 7
): DownloadGrowthPoint[] {
  const safeDays = Math.max(2, Math.min(14, Math.floor(days)));
  const todayUtcStart = Date.UTC(
    new Date(nowMs).getUTCFullYear(),
    new Date(nowMs).getUTCMonth(),
    new Date(nowMs).getUTCDate()
  );

  const buckets = new Map<string, number>();
  const dayKeys: { dateKey: string; label: string; fullDate: string }[] = [];

  for (let i = safeDays - 1; i >= 0; i--) {
    const ts = todayUtcStart - i * DAY_MS;
    const dateKey = formatUtcDateKey(ts);
    buckets.set(dateKey, 0);
    dayKeys.push({
      dateKey,
      label: formatDayLabel(ts, lang),
      fullDate: formatFullDateLabel(ts, lang),
    });
  }

  let earlierCount = 0;
  const firstWindowKey = dayKeys[0]?.dateKey ?? '';

  for (const ev of events) {
    const key = formatUtcDateKey(ev.timestampMs);
    if (buckets.has(key)) {
      buckets.set(key, (buckets.get(key) ?? 0) + 1);
    } else if (key < firstWindowKey) {
      earlierCount += 1;
    }
  }

  const loggedSum =
    earlierCount +
    Array.from(buckets.values()).reduce((sum, count) => sum + count, 0);

  const safeTotal = Math.max(0, Math.floor(totalDownloads));
  if (safeTotal > loggedSum && dayKeys.length > 0) {
    const todayKey = dayKeys[dayKeys.length - 1].dateKey;
    buckets.set(todayKey, (buckets.get(todayKey) ?? 0) + (safeTotal - loggedSum));
  }

  let runningCumulative = earlierCount;
  return dayKeys.map((entry) => {
    const downloads = buckets.get(entry.dateKey) ?? 0;
    runningCumulative += downloads;
    return {
      dateKey: entry.dateKey,
      label: entry.label,
      fullDate: entry.fullDate,
      downloads,
      cumulative: runningCumulative,
    };
  });
}
