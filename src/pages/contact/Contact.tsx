import { useDocumentTitle } from '@/hooks/useDocumentTitle';

/**
 * The design's Contact page is the shared "Contact Us" band (rendered by
 * SiteLayout after every page) with 38px of space above it.
 */
export default function Contact() {
  useDocumentTitle('Contact');
  return <div className="contact-page-spacer" />;
}
