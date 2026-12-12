import { Button } from '@/components/common/Button';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { ROUTES } from '@/utils/constants';

export default function NotFound() {
  useDocumentTitle('Page not found');

  return (
    <section className="status-page">
      <p className="status-page__code">404</p>
      <h1 className="status-page__title">Page not found</h1>
      <p className="status-page__text">The page you are looking for doesn&apos;t exist or has been moved.</p>
      <Button to={ROUTES.home} variant="primary" className="status-page__action">
        Back to home
      </Button>
    </section>
  );
}
