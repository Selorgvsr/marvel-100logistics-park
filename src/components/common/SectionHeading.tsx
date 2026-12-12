import type { ReactNode } from 'react';
import { cn, cssVars, px } from '@/utils/helpers';

export interface SectionHeadingProps {
  title: ReactNode;
  text?: string;
  /** Space above the heading in px (design default 120). */
  paddingTop?: number;
  /** dark = white text on the purple band (Revenue model). */
  tone?: 'light' | 'dark';
}

/** Centred section title with an optional grey subtitle. */
export function SectionHeading({ title, text, paddingTop, tone = 'light' }: SectionHeadingProps) {
  return (
    <div
      className={cn('section-heading', tone === 'dark' && 'section-heading--dark')}
      style={cssVars({ '--sh-pt': px(paddingTop) })}
    >
      <h2 className="section-heading__title">{title}</h2>
      {text && <p className="section-heading__text">{text}</p>}
    </div>
  );
}
