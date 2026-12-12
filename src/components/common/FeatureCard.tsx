import type { FeatureCardItem } from '@/types';
import { cn, cssVars, px } from '@/utils/helpers';

type FeatureCardSize = 'md' | 'lg';

export interface FeatureCardProps extends FeatureCardItem {
  /** md = About "What We Offer"; lg = Rent "Why lease with us?" */
  size?: FeatureCardSize;
}

export function FeatureCard({ icon, title, text, size = 'md' }: FeatureCardProps) {
  return (
    <div className={cn('feature-card', size === 'lg' && 'feature-card--lg')}>
      <img className="feature-card__icon" src={icon} alt="" />
      <h3 className="feature-card__title">{title}</h3>
      <p className="feature-card__text">{text}</p>
    </div>
  );
}

export interface FeatureCardGridProps {
  items: FeatureCardItem[];
  size?: FeatureCardSize;
  marginTop?: number;
}

export function FeatureCardGrid({ items, size, marginTop }: FeatureCardGridProps) {
  return (
    <div className="feature-cards" style={cssVars({ '--fc-mt': px(marginTop) })}>
      {items.map((item, index) => (
        <FeatureCard key={index} {...item} size={size} />
      ))}
    </div>
  );
}
