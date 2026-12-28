import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { INSTAGRAM_HANDLE } from '../data/verifiedApps';

interface CopyInstagramButtonProps {
  compact?: boolean;
}

/**
 * Compact copy-handle fallback beside Instagram links in case Instagram Lite
 * intercepts universal links on Android and opens the Home Feed.
 */
export function CopyInstagramButton({ compact = false }: CopyInstagramButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(`@${INSTAGRAM_HANDLE}`);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = `@${INSTAGRAM_HANDLE}`;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
      } finally {
        document.body.removeChild(ta);
      }
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <button
      type="button"
      onClick={() => void handleCopy()}
      aria-label={`Copy @${INSTAGRAM_HANDLE}`}
      title={copied ? `Copied @${INSTAGRAM_HANDLE}` : `Copy @${INSTAGRAM_HANDLE}`}
      data-testid="copy-instagram-handle-btn"
      className={`inline-flex items-center justify-center rounded-full border transition-colors cursor-pointer shrink-0 ${
        copied
          ? 'border-emerald-400/60 bg-emerald-500/20 text-emerald-200'
          : 'border-pink-400/35 bg-[rgba(10,10,15,0.78)] hover:border-pink-400 hover:bg-pink-500/15 text-pink-200'
      } ${compact ? 'w-7 h-7' : 'w-8 h-8'}`}
    >
      {copied ? (
        <Check className="w-3.5 h-3.5" aria-hidden="true" />
      ) : (
        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
      )}
    </button>
  );
}
