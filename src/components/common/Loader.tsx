import { cn } from '@/utils/helpers';

export interface LoaderProps {
  label?: string;
  /** Reserve a page-height area (used while a route chunk loads). */
  fullPage?: boolean;
  /** Small inline spinner, e.g. inside a button. */
  inline?: boolean;
}

export function Loader({ label = 'Loading…', fullPage = false, inline = false }: LoaderProps) {
  return (
    <span
      className={cn('loader', fullPage && 'loader--page', inline && 'loader--inline')}
      role="status"
      aria-live="polite"
    >
      <span className="loader__spinner" aria-hidden="true" />
      <span className="visually-hidden">{label}</span>
    </span>
  );
}
