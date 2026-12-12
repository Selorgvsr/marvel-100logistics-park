import type { IconTileItem } from '@/types';
import { cn, cssVars, px } from '@/utils/helpers';

export interface IconTileProps extends IconTileItem {
  /** compact = fixed 172px tile in a centred row; grid = fills a grid cell (Home). */
  variant?: 'compact' | 'grid';
}

export function IconTile({ icon, label, iconHeight = 58, variant = 'compact' }: IconTileProps) {
  return (
    <div className={cn('icon-tile', variant === 'grid' && 'icon-tile--grid')}>
      <img className="icon-tile__icon" src={icon} alt="" style={{ height: iconHeight }} />
      <div className="icon-tile__label">{label}</div>
    </div>
  );
}

export interface IconTileRowProps {
  items: IconTileItem[];
  ariaLabel: string;
  paddingTop?: number;
  /** Horizontal gap between tiles (design: 32 or 50). */
  gapX?: number;
  labelColor?: string;
}

/** Centred, wrapping row of compact icon tiles (Land, Build, Sustainability). */
export function IconTileRow({ items, ariaLabel, paddingTop, gapX, labelColor }: IconTileRowProps) {
  return (
    <section
      className="icon-tiles"
      aria-label={ariaLabel}
      style={cssVars({ '--tiles-pt': px(paddingTop), '--tiles-gap-x': px(gapX), '--tile-label': labelColor })}
    >
      <div className="icon-tiles__row">
        {items.map((item, index) => (
          <IconTile key={index} {...item} />
        ))}
      </div>
    </section>
  );
}
