import type { SplitFeatureItem } from '@/types';
import { cn } from '@/utils/helpers';

export interface SplitFeatureProps extends SplitFeatureItem {
  /** The design alternates: image left on even rows, right on odd rows. */
  imageFirst: boolean;
}

export function SplitFeature({ tag, title, paragraphs, closing, image, alt, imageFirst }: SplitFeatureProps) {
  const media = <img className="split__image" src={image} alt={alt} />;
  const body = (
    <div className="split__body">
      {tag && <span className="split__tag">{tag}</span>}
      <h3 className={cn('split__title', !tag && 'split__title--flush')}>{title}</h3>
      {paragraphs.map((paragraph) => (
        <p className="split__text" key={paragraph}>
          {paragraph}
        </p>
      ))}
      {closing && <p className="split__closing">{closing}</p>}
    </div>
  );

  return (
    <div className="split">
      {imageFirst ? media : body}
      {imageFirst ? body : media}
    </div>
  );
}

/** Stacked list of alternating image/text rows. */
export function SplitFeatureList({ items }: { items: SplitFeatureItem[] }) {
  return (
    <div className="split-list">
      {items.map((item, index) => (
        <SplitFeature key={item.title} {...item} imageFirst={index % 2 === 0} />
      ))}
    </div>
  );
}
