import { useRef, useState, type ReactNode, type PointerEvent as ReactPointerEvent } from 'react';

export type GooeyButtonVariant = 'primary' | 'install' | 'ghost' | 'icon';

interface GooeyBaseProps {
  children: ReactNode;
  variant?: GooeyButtonVariant;
  className?: string;
  testId?: string;
  ariaLabel?: string;
  title?: string;
}

interface GooeyLinkProps extends GooeyBaseProps {
  href: string;
  target?: string;
  rel?: string;
  onClick?: () => void;
}

interface GooeyActionProps extends GooeyBaseProps {
  href?: undefined;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  onClick?: () => void;
}

export type GooeyLiquidButtonProps = GooeyLinkProps | GooeyActionProps;

/**
 * Shared hidden SVG gooey filter rendered once in App.tsx.
 * Applied strictly on active press so idle buttons pay zero GPU filter cost.
 */
export function GooeySvgFilterDefs() {
  return (
    <svg
      aria-hidden="true"
      className="fixed w-0 h-0 pointer-events-none overflow-hidden"
      width="0"
      height="0"
    >
      <defs>
        <filter id="rr-goo-filter">
          <feGaussianBlur in="SourceGraphic" stdDeviation="6" result="blur" />
          <feColorMatrix
            in="blur"
            mode="matrix"
            values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -8"
            result="goo"
          />
          <feBlend in="SourceGraphic" in2="goo" />
        </filter>
      </defs>
    </svg>
  );
}

const VARIANT_CLASSES: Record<GooeyButtonVariant, string> = {
  primary:
    'rr-gooey-btn border border-purple-400/55 bg-[rgba(10,10,16,0.9)] shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_10px_24px_-12px_rgba(168,85,247,0.55)]',
  install:
    'rr-gooey-btn rr-gooey-emerald border border-emerald-400/55 bg-[rgba(8,14,12,0.9)] shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_10px_24px_-12px_rgba(52,211,153,0.48)]',
  ghost:
    'rr-gooey-btn rr-gooey-sky border border-white/20 bg-[rgba(10,10,15,0.82)] shadow-[inset_0_1px_0_rgba(255,255,255,0.16)]',
  icon:
    'rr-gooey-btn border border-white/20 bg-[rgba(10,10,15,0.85)] shadow-[inset_0_1px_0_rgba(255,255,255,0.16)]',
};

/**
 * Sticky gooey / liquid 3D tactile dark-glass pill button with subtle micro-grid
 * sheen, top specular rim, multi-color gradient text, active-press SVG gooey pull,
 * and expanding electric glow ring anchored at the exact tap coordinates.
 */
export function GooeyLiquidButton(props: GooeyLiquidButtonProps) {
  const {
    children,
    variant = 'primary',
    className = '',
    testId,
    ariaLabel,
    title,
  } = props;

  const [pressing, setPressing] = useState(false);
  const [rippleKey, setRippleKey] = useState(0);
  const [pull, setPull] = useState({ x: 0, y: 0, rx: 50, ry: 50 });
  const ref = useRef<HTMLElement | null>(null);

  const updatePointer = (e: ReactPointerEvent<HTMLElement>, triggerRipple: boolean) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = Math.max(0, Math.min(rect.width, e.clientX - rect.left));
    const py = Math.max(0, Math.min(rect.height, e.clientY - rect.top));
    const dx = ((px / Math.max(1, rect.width)) - 0.5) * 2;
    const dy = ((py / Math.max(1, rect.height)) - 0.5) * 2;

    setPull({
      x: Number((dx * 5).toFixed(1)),
      y: Number((dy * 3.5).toFixed(1)),
      rx: Number(((px / Math.max(1, rect.width)) * 100).toFixed(1)),
      ry: Number(((py / Math.max(1, rect.height)) * 100).toFixed(1)),
    });
    if (triggerRipple) {
      setRippleKey((k) => k + 1);
    }
  };

  const handlePointerDown = (e: ReactPointerEvent<HTMLElement>) => {
    setPressing(true);
    updatePointer(e, true);
  };

  const handlePointerMove = (e: ReactPointerEvent<HTMLElement>) => {
    if (!pressing) return;
    updatePointer(e, false);
  };

  const release = () => {
    setPressing(false);
    setPull((prev) => ({ ...prev, x: 0, y: 0 }));
  };

  const baseClasses = `relative overflow-hidden select-none inline-flex items-center justify-center rounded-full font-bold whitespace-nowrap cursor-pointer ${VARIANT_CLASSES[variant]} ${className}`;

  const styleObj = {
    '--goo-tx': `${pull.x}px`,
    '--goo-ty': `${pull.y}px`,
    '--tap-x': `${pull.rx}%`,
    '--tap-y': `${pull.ry}%`,
  } as React.CSSProperties;

  const innerContent = (
    <>
      {/* Subtle micro-grid sheen inside dark capsule surface */}
      <span aria-hidden="true" className="rr-gooey-grid pointer-events-none absolute inset-0 rounded-full" />

      {/* Gooey liquid droplet pull layer (SVG goo filter active ONLY during press) */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden rounded-full"
        style={pressing ? { filter: 'url(#rr-goo-filter)' } : undefined}
      >
        <span
          className={`rr-gooey-droplet absolute rounded-full ${
            variant === 'install'
              ? 'bg-emerald-400/55'
              : 'bg-gradient-to-r from-[#38BDF8]/65 via-[#C084FC]/65 to-[#FB923C]/65'
          }`}
          style={{
            width: '48px',
            height: '48px',
            left: `calc(${pull.rx}% - 24px)`,
            top: `calc(${pull.ry}% - 24px)`,
            opacity: pressing ? 0.9 : 0,
            transform: `translate3d(${pull.x * 1.4}px, ${pull.y * 1.4}px, 0) scale(${pressing ? 1.18 : 0.4})`,
          }}
        />
      </span>

      {/* Expanding electric glow ring anchored at tap coordinates */}
      {rippleKey > 0 && (
        <span
          key={rippleKey}
          aria-hidden="true"
          className={`rr-gooey-ring pointer-events-none absolute rounded-full border-2 ${
            variant === 'install' ? 'border-emerald-300' : 'border-sky-300'
          }`}
          style={{
            left: `${pull.rx}%`,
            top: `${pull.ry}%`,
          }}
        />
      )}

      {/* Multi-color gradient label content kept crisp & readable at all times */}
      <span className="relative z-10 inline-flex items-center justify-center gap-1.5">
        {children}
      </span>
    </>
  );

  if ('href' in props && typeof props.href === 'string') {
    const linkProps = props as GooeyLinkProps;
    return (
      <a
        ref={(node) => {
          ref.current = node;
        }}
        href={linkProps.href}
        target={linkProps.target}
        rel={linkProps.rel}
        data-testid={testId}
        data-pressing={pressing ? 'true' : 'false'}
        aria-label={ariaLabel}
        title={title}
        onClick={linkProps.onClick}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={release}
        onPointerLeave={release}
        onPointerCancel={release}
        style={styleObj}
        className={baseClasses}
      >
        {innerContent}
      </a>
    );
  }

  const actionProps = props as GooeyActionProps;
  return (
    <button
      ref={(node) => {
        ref.current = node;
      }}
      type={actionProps.type ?? 'button'}
      disabled={actionProps.disabled}
      data-testid={testId}
      data-pressing={pressing ? 'true' : 'false'}
      aria-label={ariaLabel}
      title={title}
      onClick={actionProps.onClick}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={release}
      onPointerLeave={release}
      onPointerCancel={release}
      style={styleObj}
      className={baseClasses}
    >
      {innerContent}
    </button>
  );
}
