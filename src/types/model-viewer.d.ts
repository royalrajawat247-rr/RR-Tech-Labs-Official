import type { DetailedHTMLProps, HTMLAttributes } from 'react';

export interface ModelViewerAttributes extends HTMLAttributes<HTMLElement> {
  src?: string;
  alt?: string;
  ar?: boolean;
  'ar-modes'?: string;
  'camera-controls'?: boolean;
  'auto-rotate'?: boolean;
  'auto-rotate-delay'?: string | number;
  'rotation-per-second'?: string;
  'shadow-intensity'?: string | number;
  'exposure'?: string | number;
  'environment-image'?: string;
  'touch-action'?: string;
}

declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      'model-viewer': DetailedHTMLProps<ModelViewerAttributes, HTMLElement>;
    }
  }
}
