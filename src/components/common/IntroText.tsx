import type { ReactNode } from 'react';
import { cssVars, px } from '@/utils/helpers';

export interface IntroTextProps {
  children: ReactNode;
  paddingTop?: number;
  maxWidth?: number;
  lineHeight?: number;
}

/** Bold lead paragraph that follows each page hero. */
export function IntroText({ children, paddingTop, maxWidth, lineHeight }: IntroTextProps) {
  return (
    <section
      className="intro"
      style={cssVars({ '--intro-pt': px(paddingTop), '--intro-max': px(maxWidth), '--intro-lh': lineHeight })}
    >
      <p className="intro__text">{children}</p>
    </section>
  );
}
