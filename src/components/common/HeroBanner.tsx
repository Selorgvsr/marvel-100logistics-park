import type { ReactNode } from 'react';
import { cn, cssVars, px } from '@/utils/helpers';

const SHADOWS = {
  none: 'none',
  soft: '0 1px 3px rgba(0, 0, 0, 0.25)',
  strong: '0 1px 3px rgba(0, 0, 0, 0.3)',
} as const;

const OVERLAYS = {
  dim: 'var(--color-overlay)',
  dark: 'var(--color-overlay-strong)',
} as const;

const BACKGROUNDS = {
  slate: 'var(--color-hero-slate)',
  plum: 'var(--color-hero-plum)',
} as const;

export interface HeroBannerProps {
  image: string;
  alt?: string;
  title: ReactNode;
  /**
   * plain:   the title itself is the absolutely-positioned flex box over the image
   *          (About, Land, Build, Rent & Lease, Sustainability).
   * overlay: a tinted layer holds eyebrow/title/subtitle (Buy, Sell, Revenue, Solar).
   */
  variant?: 'plain' | 'overlay';
  overlay?: keyof typeof OVERLAYS;
  eyebrow?: string;
  subtitle?: string;
  background?: keyof typeof BACKGROUNDS;
  shadow?: keyof typeof SHADOWS;
  paddingTop?: number;
  maxWidth?: number;
  radius?: number;
  aspectRatio?: string;
  minHeight?: number;
  titleSize?: number;
  titleWeight?: number;
  titleLineHeight?: number;
  /** CSS padding of the text layer, e.g. "24px 8%". */
  contentPadding?: string;
}

/** Rounded hero image with a centred white title, used at the top of inner pages. */
export function HeroBanner({
  image,
  alt = '',
  title,
  variant = 'plain',
  overlay = 'dim',
  eyebrow,
  subtitle,
  background = 'slate',
  shadow = 'strong',
  paddingTop,
  maxWidth,
  radius,
  aspectRatio,
  minHeight,
  titleSize,
  titleWeight,
  titleLineHeight,
  contentPadding,
}: HeroBannerProps) {
  const style = cssVars({
    '--hero-pt': px(paddingTop),
    '--hero-max': px(maxWidth),
    '--hero-radius': px(radius),
    '--hero-aspect': aspectRatio,
    '--hero-min-h': px(minHeight),
    '--hero-bg': BACKGROUNDS[background],
    '--hero-overlay': variant === 'overlay' ? OVERLAYS[overlay] : undefined,
    '--hero-shadow': SHADOWS[shadow],
    '--hero-title-size': px(titleSize),
    '--hero-title-weight': titleWeight,
    '--hero-title-lh': titleLineHeight,
    '--hero-content-pad': contentPadding,
  });

  return (
    <section className="hero" style={style}>
      <div className="hero__frame">
        <img className="hero__image" src={image} alt={alt} />
        {variant === 'plain' ? (
          <h1 className={cn('hero__title', 'hero__title--plain')}>{title}</h1>
        ) : (
          <div className="hero__overlay">
            {eyebrow && <p className="hero__eyebrow">{eyebrow}</p>}
            <h1 className={cn('hero__title', eyebrow && 'hero__title--after-eyebrow')}>{title}</h1>
            {subtitle && <p className="hero__subtitle">{subtitle}</p>}
          </div>
        )}
      </div>
    </section>
  );
}
