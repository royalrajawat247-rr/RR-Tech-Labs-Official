export function toggleFaqIndex(currentIndex: number | null, targetIndex: number): number | null {
  if (targetIndex < 0 || !Number.isInteger(targetIndex)) {
    return currentIndex;
  }
  return currentIndex === targetIndex ? null : targetIndex;
}
