interface BrandIconProps {
  size?: number;
  className?: string;
}

/** Official Instagram multi-color gradient camera-square icon */
export function InstagramBrandIcon({ size = 18, className = '' }: BrandIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`shrink-0 ${className}`}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="rr-ig-official-rad" cx="30%" cy="107%" r="150%">
          <stop offset="0%" stopColor="#FDF497" />
          <stop offset="5%" stopColor="#FDF497" />
          <stop offset="45%" stopColor="#FD5949" />
          <stop offset="60%" stopColor="#D6249F" />
          <stop offset="90%" stopColor="#285AEB" />
        </radialGradient>
      </defs>
      <rect x="1.5" y="1.5" width="21" height="21" rx="6" fill="url(#rr-ig-official-rad)" />
      <rect x="5.2" y="5.2" width="13.6" height="13.6" rx="4" stroke="#FFFFFF" strokeWidth="1.75" />
      <circle cx="12" cy="12" r="3.35" stroke="#FFFFFF" strokeWidth="1.75" />
      <circle cx="16.25" cy="7.75" r="1.05" fill="#FFFFFF" />
    </svg>
  );
}

/** Official Telegram blue circle paper-plane icon */
export function TelegramBrandIcon({ size = 18, className = '' }: BrandIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`shrink-0 ${className}`}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10.5" fill="#26A5E4" />
      <path
        d="M17.28 7.52a.72.72 0 0 0-.77-.11L6.18 11.45c-.46.18-.44.84.03.99l2.63.83 1.03 3.21c.12.37.58.49.86.22l1.48-1.41 2.86 2.11c.38.28.92.07 1.01-.39l1.52-8.77a.72.72 0 0 0-.32-.72Z"
        fill="#FFFFFF"
      />
      <path
        d="M9.6 13.06 15.1 9.5a.18.18 0 0 1 .22.28l-4.46 4.1-.2 1.88-.82-2.55a.2.2 0 0 1 .08-.23Z"
        fill="#C8E6F8"
      />
    </svg>
  );
}

/** Official WhatsApp green speech-bubble phone icon */
export function WhatsAppBrandIcon({ size = 18, className = '' }: BrandIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`shrink-0 ${className}`}
      aria-hidden="true"
    >
      <path
        d="M12.02 2a9.86 9.86 0 0 0-8.48 14.92L2.1 22l5.22-1.37A9.86 9.86 0 1 0 12.02 2Z"
        fill="#25D366"
      />
      <path
        d="M12.02 3.85a8 8 0 0 1 6.72 12.35 8 8 0 0 1-10.74 2.57l-.38-.22-2.75.72.74-2.68-.25-.4a8 8 0 0 1 6.66-12.34Z"
        fill="#25D366"
        stroke="#FFFFFF"
        strokeWidth="1.25"
      />
      <path
        d="M9.42 7.9c-.21-.47-.44-.48-.65-.49h-.55c-.19 0-.5.07-.76.36-.26.29-1 .98-1 2.38 0 1.4 1.02 2.76 1.16 2.95.14.19 1.98 3.17 4.88 4.32 2.42.95 2.91.76 3.43.71.52-.05 1.69-.69 1.93-1.36.24-.67.24-1.24.17-1.36-.07-.12-.26-.19-.55-.33-.29-.14-1.69-.83-1.95-.93-.26-.1-.45-.14-.64.14-.19.29-.74.93-.9 1.12-.17.19-.33.21-.62.07-.29-.14-1.21-.45-2.31-1.43-.85-.76-1.43-1.7-1.6-1.98-.17-.29-.02-.44.12-.59.13-.13.29-.33.43-.5.14-.17.19-.29.29-.48.1-.19.05-.36-.02-.5-.07-.14-.63-1.56-.88-2.13Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

/** Official Gmail multi-color M-envelope icon */
export function GmailBrandIcon({ size = 18, className = '' }: BrandIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`shrink-0 ${className}`}
      aria-hidden="true"
    >
      <rect x="2" y="4.5" width="20" height="15" rx="2.5" fill="#FFFFFF" />
      <path d="M2 7a2.5 2.5 0 0 1 2.5-2.5H6v15H4.5A2.5 2.5 0 0 1 2 17V7Z" fill="#4285F4" />
      <path d="M22 7a2.5 2.5 0 0 0-2.5-2.5H18v15h1.5A2.5 2.5 0 0 0 22 17V7Z" fill="#34A853" />
      <path d="M18 4.5v5.65l4-3.05V7a2.5 2.5 0 0 0-4-2Z" fill="#FBBC05" />
      <path d="M6 4.5 12 9.1l6-4.6v5.65l-6 4.6-6-4.6V4.5Z" fill="#EA4335" />
      <path d="M2 7v.1l4 3.05V4.5H4.5A2.5 2.5 0 0 0 2 7Z" fill="#C5221F" />
    </svg>
  );
}
