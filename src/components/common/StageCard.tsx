import type { StageItem } from '@/types';
import { ROUTES } from '@/utils/constants';
import { Button } from './Button';

export function StageCard({ range, percent, title, text, cta }: StageItem) {
  return (
    <div className="stage-card">
      <div className="stage-card__meta">
        <span className="stage-card__range">{range}</span>
        <span className="stage-card__badge">{`${percent}% complete`}</span>
      </div>
      <h3 className="stage-card__title">{title}</h3>
      <p className="stage-card__text">{text}</p>
      <div
        className="stage-card__progress"
        role="progressbar"
        aria-label={`${title} completion`}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percent}
      >
        <div className="stage-card__progress-bar" style={{ width: `${percent}%` }} />
      </div>
      <Button to={ROUTES.contact} variant="primary" className="stage-card__cta">
        {cta}
      </Button>
    </div>
  );
}

/** Four-up grid of development-stage cards (Buy and Sell pages). */
export function StageCardGrid({ items }: { items: StageItem[] }) {
  return (
    <div className="stage-cards">
      {items.map((item) => (
        <StageCard key={item.title} {...item} />
      ))}
    </div>
  );
}
