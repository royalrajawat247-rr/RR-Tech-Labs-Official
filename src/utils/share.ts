export interface SharePayload {
  title: string;
  text: string;
  url: string;
}

export async function shareContent(payload: SharePayload): Promise<{ success: boolean; method: 'native' | 'clipboard' }> {
  if (typeof window === 'undefined') {
    return { success: false, method: 'clipboard' };
  }

  const shareData: ShareData = {
    title: payload.title,
    text: payload.text,
    url: payload.url,
  };

  if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
    try {
      // Check if data can be shared if canShare is available
      if (typeof navigator.canShare === 'function' && !navigator.canShare(shareData)) {
        // Fallback to clipboard
        await navigator.clipboard.writeText(`${payload.title} — ${payload.text}\n${payload.url}`);
        return { success: true, method: 'clipboard' };
      }

      await navigator.share(shareData);
      return { success: true, method: 'native' };
    } catch (err: any) {
      // AbortError means user cancelled the native share sheet
      if (err?.name === 'AbortError') {
        return { success: false, method: 'native' };
      }
      // Fallback to clipboard on other errors
      try {
        await navigator.clipboard.writeText(`${payload.title} — ${payload.text}\n${payload.url}`);
        return { success: true, method: 'clipboard' };
      } catch {
        return { success: false, method: 'clipboard' };
      }
    }
  }

  // Fallback to clipboard write
  try {
    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(`${payload.title} — ${payload.text}\n${payload.url}`);
      return { success: true, method: 'clipboard' };
    }
  } catch {
    // ignore
  }

  return { success: false, method: 'clipboard' };
}
