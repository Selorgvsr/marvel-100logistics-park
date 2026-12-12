import { useId, useRef, useState, type KeyboardEvent } from 'react';
import type { StepTabItem } from '@/types';
import { cssVars, px } from '@/utils/helpers';

export interface StepTabsProps {
  title: string;
  subtitle?: string;
  items: StepTabItem[];
  /** Accessible name of the tab list. */
  ariaLabel: string;
  /* Layout values that differ slightly from page to page in the design. */
  marginTop?: number;
  padding?: string;
  maxWidth?: number;
  gapX?: number;
  listOffset?: number;
  panelMaxWidth?: number;
  imageAspect?: string;
}

/**
 * Dark purple band with a numbered vertical tab list and a detail panel
 * (Build, Land, Rent & Lease, Sustainability, Buy and Sell pages).
 */
export function StepTabs({
  title,
  subtitle,
  items,
  ariaLabel,
  marginTop,
  padding,
  maxWidth,
  gapX,
  listOffset,
  panelMaxWidth,
  imageAspect,
}: StepTabsProps) {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const baseId = useId();
  const current = items[active];
  const hasMore = items.some((item) => item.more);

  const focusTab = (index: number) => {
    setActive(index);
    tabRefs.current[index]?.focus();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = items.length - 1;
    let next: number | null = null;
    switch (event.key) {
      case 'ArrowDown':
      case 'ArrowRight':
        next = index === last ? 0 : index + 1;
        break;
      case 'ArrowUp':
      case 'ArrowLeft':
        next = index === 0 ? last : index - 1;
        break;
      case 'Home':
        next = 0;
        break;
      case 'End':
        next = last;
        break;
      default:
        break;
    }
    if (next !== null) {
      event.preventDefault();
      focusTab(next);
    }
  };

  if (!current) return null;

  return (
    <section
      className="step-tabs"
      style={cssVars({
        '--st-mt': px(marginTop),
        '--st-pad': padding,
        '--st-max': px(maxWidth),
        '--st-gap-x': px(gapX),
        '--st-list-ml': px(listOffset),
        '--st-panel-max': px(panelMaxWidth),
        '--st-img-aspect': imageAspect,
        '--st-img-mt': hasMore ? '26px' : undefined,
      })}
    >
      <div className="step-tabs__inner">
        <h2 className="step-tabs__title">{title}</h2>
        {subtitle && <p className="step-tabs__subtitle">{subtitle}</p>}

        <div className="step-tabs__body">
          <div className="step-tabs__list" role="tablist" aria-label={ariaLabel} aria-orientation="vertical">
            {items.map((item, index) => {
              const selected = index === active;
              return (
                <button
                  key={item.label}
                  ref={(node) => {
                    tabRefs.current[index] = node;
                  }}
                  type="button"
                  role="tab"
                  id={`${baseId}-tab-${index}`}
                  aria-selected={selected}
                  aria-controls={`${baseId}-panel`}
                  tabIndex={selected ? 0 : -1}
                  className="step-tabs__tab"
                  onClick={() => setActive(index)}
                  onKeyDown={(event) => handleKeyDown(event, index)}
                >
                  {`${index + 1}. ${item.label}`}
                </button>
              );
            })}
          </div>

          <div
            className="step-tabs__panel"
            role="tabpanel"
            id={`${baseId}-panel`}
            aria-labelledby={`${baseId}-tab-${active}`}
          >
            <h3 className="step-tabs__panel-title">{current.title}</h3>
            <p className="step-tabs__panel-text">{current.text}</p>
            {current.more && <p className="step-tabs__panel-more">{current.more}</p>}
            <img className="step-tabs__panel-image" src={current.image} alt={current.alt} />
          </div>
        </div>
      </div>
    </section>
  );
}
