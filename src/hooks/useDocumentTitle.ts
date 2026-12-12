import { useEffect } from 'react';
import { formatPageTitle } from '@/utils/helpers';

/** Sets document.title to "Marvel 100 Logistics Park — {title}" (matches the design's page titles). */
export function useDocumentTitle(title?: string): void {
  useEffect(() => {
    document.title = formatPageTitle(title);
  }, [title]);
}
