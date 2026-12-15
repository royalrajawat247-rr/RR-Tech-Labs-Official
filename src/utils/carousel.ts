export const DEFAULT_SLIDE_COUNT = 10;

export function clampSlideIndex(index: number, total = DEFAULT_SLIDE_COUNT): number {
  if (!Number.isFinite(total) || total <= 0) return 0;
  if (!Number.isFinite(index)) return 0;
  return Math.max(0, Math.min(total - 1, Math.trunc(index)));
}

export function nextSlideIndex(current: number, total = DEFAULT_SLIDE_COUNT): number {
  if (total <= 0) return 0;
  return (clampSlideIndex(current, total) + 1) % total;
}

export function prevSlideIndex(current: number, total = DEFAULT_SLIDE_COUNT): number {
  if (total <= 0) return 0;
  return (clampSlideIndex(current, total) - 1 + total) % total;
}

export function resolveSwipeDirection(
  deltaX: number,
  thresholdPx = 36
): 'next' | 'prev' | 'none' {
  if (!Number.isFinite(deltaX)) return 'none';
  if (deltaX <= -thresholdPx) return 'next';
  if (deltaX >= thresholdPx) return 'prev';
  return 'none';
}

export function formatSlideCounter(current: number, total = DEFAULT_SLIDE_COUNT): string {
  const safeTotal = Math.max(1, Math.trunc(total));
  const safeIdx = clampSlideIndex(current, safeTotal);
  return `${safeIdx + 1} / ${safeTotal}`;
}
