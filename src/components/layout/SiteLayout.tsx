import { Outlet } from 'react-router-dom';
import { ContactSection } from './ContactSection';
import { Footer } from './Footer';
import { Header } from './Header';

export interface SiteLayoutProps {
  /** Show the shared "Contact Us" band after the page content (all design pages do). */
  withContact?: boolean;
}

/** Header + page + (contact band) + footer, as every page of the design is built. */
export function SiteLayout({ withContact = true }: SiteLayoutProps) {
  return (
    <div className="site">
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1} className="site__main">
        <Outlet />
        {withContact && <ContactSection />}
      </main>
      <Footer />
    </div>
  );
}
