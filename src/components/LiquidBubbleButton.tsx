import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { GmailBrandIcon, WhatsAppBrandIcon } from './SocialBrandIcons';

export type LiquidBubbleVariant = 'email' | 'whatsapp';

interface LiquidBubbleButtonProps {
  variant: LiquidBubbleVariant;
  href?: string;
  target?: string;
  rel?: string;
  onClick?: () => void;
  testId?: string;
  className?: string;
  children: ReactNode;
  iconSize?: number;
  ariaLabel?: string;
}

const MICRO_BUBBLES: readonly {
  left: string;
  size: number;
  duration: string;
  delay: string;
  driftX: string;
  opacity: number;
}[] = [
  { left: '12%', size: 6, duration: '4.6s', delay: '-0.8s', driftX: '8px', opacity: 0.48 },
  { left: '28%', size: 4, duration: '5.4s', delay: '-2.1s', driftX: '-6px', opacity: 0.38 },
  { left: '46%', size: 7, duration: '4.9s', delay: '-1.3s', driftX: '10px', opacity: 0.42 },
  { left: '66%', size: 5, duration: '5.8s', delay: '-3.0s', driftX: '-7px', opacity: 0.4 },
  { left: '82%', size: 6, duration: '4.4s', delay: '-0.4s', driftX: '-9px', opacity: 0.46 },
  { left: '91%', size: 3.5, duration: '5.2s', delay: '-2.6s', driftX: '5px', opacity: 0.36 },
];

export function LiquidBubbleButton({
  variant,
  href,
  target,
  rel,
  onClick,
  testId,
  className = '',
  children,
  iconSize = 18,
  ariaLabel,
}: LiquidBubbleButtonProps) {
  const uid = useId().replace(/:/g, '');
  const ref = useRef<HTMLAnchorElement | HTMLButtonElement | null>(null);
  const [size, setSize] = useState<{ w: number; h: number }>({ w: 280, h: 44 });
  const [pressing, setPressing] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const update = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width > 12 && rect.height > 12) {
        setSize({ w: Math.round(rect.width), h: Math.round(rect.height) });
      }
    };

    update();
    if (typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const isEmail = variant === 'email';
  const pad = 1;
  const rw = Math.max(10, size.w - pad * 2);
  const rh = Math.max(10, size.h - pad * 2);
  const rx = rh / 2;
  // Exact capsule perimeter: 2 straight edges + 1 full circle circumference
  const perimeter = Math.round(2 * Math.max(0, rw - rh) + Math.PI * rh);
  const primaryArc = Math.max(38, Math.round(perimeter * 0.22));
  const secondaryArc = Math.max(24, Math.round(perimeter * 0.14));

  const gradId = `rr-lbb-grad-${uid}`;
  const grad2Id = `rr-lbb-grad2-${uid}`;

  const capsuleStyleClass = isEmail
    ? 'rr-bubble-btn rr-bubble-email'
    : 'rr-bubble-btn rr-bubble-whatsapp';

  const bubbleTint = isEmail
    ? 'radial-gradient(circle at 30% 30%, rgba(255,255,255,0.85), rgba(56,189,248,0.55) 45%, rgba(192,132,252,0.18) 100%)'
    : 'radial-gradient(circle at 30% 30%, rgba(255,255,255,0.85), rgba(52,211,153,0.55) 45%, rgba(56,189,248,0.18) 100%)';

  const textGradientClass = isEmail
    ? 'rr-gradient-text'
    : 'bg-gradient-to-r from-[#34D399] via-[#38BDF8] to-[#C084FC] bg-clip-text text-transparent';

  const innerContent = (
    <>
      {/* Translucent drifting micro-bubbles clipped inside pill */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-full overflow-hidden"
      >
        {/* Top specular glass highlight */}
        <span
          className="absolute inset-x-4 top-[1px] h-[44%] rounded-full"
          style={{
            background: isEmail
              ? 'linear-gradient(180deg, rgba(255,255,255,0.24) 0%, rgba(192,132,252,0.08) 55%, transparent 100%)'
              : 'linear-gradient(180deg, rgba(255,255,255,0.22) 0%, rgba(52,211,153,0.09) 55%, transparent 100%)',
          }}
        />
        {/* Soft bottom inner caustic glow */}
        <span
          className="absolute inset-x-6 bottom-0 h-[38%] rounded-full blur-[6px]"
          style={{
            background: isEmail
              ? 'radial-gradient(ellipse at center, rgba(192,132,252,0.34), rgba(56,189,248,0.22), transparent 75%)'
              : 'radial-gradient(ellipse at center, rgba(52,211,153,0.36), rgba(56,189,248,0.2), transparent 75%)',
          }}
        />
        {/* Drifting micro-bubbles */}
        {MICRO_BUBBLES.map((b, i) => (
          <span
            key={i}
            className="rr-micro-bubble absolute -bottom-2 rounded-full"
            style={
              {
                left: b.left,
                width: `${b.size}px`,
                height: `${b.size}px`,
                opacity: b.opacity,
                background: bubbleTint,
                animationDuration: b.duration,
                animationDelay: b.delay,
                '--mb-dx': b.driftX,
              } as React.CSSProperties
            }
          />
        ))}
      </span>

      {/* Razor-thin 1.5px SVG running edge lightning hugging exact capsule border */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 w-full h-full overflow-hidden rounded-full"
        viewBox={`0 0 ${size.w} ${size.h}`}
        fill="none"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="0%">
            {isEmail ? (
              <>
                <stop offset="0%" stopColor="#38BDF8" stopOpacity="0" />
                <stop offset="35%" stopColor="#38BDF8" stopOpacity="1" />
                <stop offset="68%" stopColor="#C084FC" stopOpacity="1" />
                <stop offset="92%" stopColor="#FFFFFF" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#FB923C" stopOpacity="0.2" />
              </>
            ) : (
              <>
                <stop offset="0%" stopColor="#34D399" stopOpacity="0" />
                <stop offset="38%" stopColor="#34D399" stopOpacity="1" />
                <stop offset="72%" stopColor="#38BDF8" stopOpacity="1" />
                <stop offset="95%" stopColor="#FFFFFF" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#34D399" stopOpacity="0.2" />
              </>
            )}
          </linearGradient>
          <linearGradient id={grad2Id} x1="100%" y1="100%" x2="0%" y2="0%">
            {isEmail ? (
              <>
                <stop offset="0%" stopColor="#FB923C" stopOpacity="0" />
                <stop offset="45%" stopColor="#C084FC" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.95" />
              </>
            ) : (
              <>
                <stop offset="0%" stopColor="#38BDF8" stopOpacity="0" />
                <stop offset="48%" stopColor="#34D399" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#6EE7B7" stopOpacity="0.9" />
              </>
            )}
          </linearGradient>
        </defs>

        {/* Subtle resting hairline border track */}
        <rect
          x={pad}
          y={pad}
          width={rw}
          height={rh}
          rx={rx}
          ry={rx}
          stroke={isEmail ? 'rgba(192,132,252,0.34)' : 'rgba(52,211,153,0.38)'}
          strokeWidth={1}
        />

        {/* Primary crisp 1.5px lightning arc */}
        <rect
          x={pad}
          y={pad}
          width={rw}
          height={rh}
          rx={rx}
          ry={rx}
          stroke={`url(#${gradId})`}
          strokeWidth={1.5}
          strokeLinecap="round"
          strokeDasharray={`${primaryArc} ${Math.max(10, perimeter - primaryArc)}`}
          className="rr-edge-lightning-arc"
          style={{ '--edge-perim': `${-perimeter}px` } as React.CSSProperties}
        />

        {/* Secondary opposite-phase spark arc */}
        <rect
          x={pad}
          y={pad}
          width={rw}
          height={rh}
          rx={rx}
          ry={rx}
          stroke={`url(#${grad2Id})`}
          strokeWidth={1.25}
          strokeLinecap="round"
          strokeDasharray={`${secondaryArc} ${Math.max(10, perimeter - secondaryArc)}`}
          strokeDashoffset={Math.round(perimeter * 0.5)}
          className="rr-edge-lightning-arc-slow"
          style={
            {
              '--edge-start': `${Math.round(perimeter * 0.5)}px`,
              '--edge-end': `${Math.round(perimeter * 0.5) - perimeter}px`,
            } as React.CSSProperties
          }
        />
      </svg>

      {/* Authentic Brand Icon + Vibrant Gradient Label */}
      <span className="relative z-10 inline-flex items-center justify-center gap-2 whitespace-nowrap">
        {isEmail ? <GmailBrandIcon size={iconSize} /> : <WhatsAppBrandIcon size={iconSize} />}
        <span className={`font-semibold tracking-tight ${textGradientClass}`}>{children}</span>
      </span>
    </>
  );

  const sharedClasses = `${capsuleStyleClass} relative w-full min-h-[42px] px-4 py-2 rounded-full inline-flex items-center justify-center text-xs sm:text-[12.5px] cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${className}`;

  const handlers = {
    onPointerDown: () => setPressing(true),
    onPointerUp: () => setPressing(false),
    onPointerLeave: () => setPressing(false),
    onPointerCancel: () => setPressing(false),
  };

  if (href) {
    return (
      <a
        ref={ref as React.RefObject<HTMLAnchorElement>}
        href={href}
        target={target}
        rel={rel}
        data-testid={testId}
        data-pressing={pressing ? 'true' : undefined}
        aria-label={ariaLabel}
        onClick={onClick}
        className={sharedClasses}
        {...handlers}
      >
        {innerContent}
      </a>
    );
  }

  return (
    <button
      ref={ref as React.RefObject<HTMLButtonElement>}
      type="button"
      data-testid={testId}
      data-pressing={pressing ? 'true' : undefined}
      aria-label={ariaLabel}
      onClick={onClick}
      className={sharedClasses}
      {...handlers}
    >
      {innerContent}
    </button>
  );
}
