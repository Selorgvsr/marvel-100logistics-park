import { useId, useState } from 'react';
import type { FaqItem } from '@/types';

export interface FaqAccordionProps {
  items: FaqItem[];
}

/** Single-open FAQ list (Buy and Sell pages). */
export function FaqAccordion({ items }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState(-1);
  const baseId = useId();

  return (
    <section className="faq">
      <div className="faq__list">
        {items.map((item, index) => {
          const open = index === openIndex;
          const answerId = `${baseId}-answer-${index}`;
          return (
            <div className="faq__item" key={item.question}>
              <button
                type="button"
                className="faq__question"
                aria-expanded={open}
                aria-controls={answerId}
                onClick={() => setOpenIndex(open ? -1 : index)}
              >
                <span>{item.question}</span>
                <span className="faq__sign" aria-hidden="true">
                  {open ? '−' : '+'}
                </span>
              </button>
              {open && (
                <p className="faq__answer" id={answerId}>
                  {item.answer}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
