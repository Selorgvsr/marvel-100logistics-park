import { Link } from 'react-router-dom';
import { CopyrightIcon, MailIcon, PhoneIcon } from '@/assets/icons';
import {
  CONTACT,
  COPYRIGHT_TEXT,
  FOOTER_COMPANY_NAV,
  FOOTER_SERVICES_NAV,
  LOGO_ALT,
  LOGO_SRC,
  ROUTES,
} from '@/utils/constants';
import type { NavItem } from '@/types';

function FooterNav({ label, items }: { label: string; items: NavItem[] }) {
  return (
    <nav className="site-footer__nav" aria-label={label}>
      {items.map((item) => (
        <Link key={`${label}-${item.to}`} to={item.to} className="site-footer__link">
          {item.label}
        </Link>
      ))}
    </nav>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__main">
        <div className="site-footer__columns">
          <div className="site-footer__brand">
            <Link to={ROUTES.home} className="site-footer__logo" aria-label="Marvel 100 Logistics Park home">
              <img src={LOGO_SRC} alt={LOGO_ALT} width={120} height={80} />
            </Link>
            <p className="site-footer__about">
              We provide advanced storage solutions to keep your goods safe. Our team is ready to enhance your
              logistics and efficiency. Let us support your business!
            </p>
          </div>

          <FooterNav label="Company" items={FOOTER_COMPANY_NAV} />
          <FooterNav label="Services" items={FOOTER_SERVICES_NAV} />

          <div className="site-footer__contact">
            <h2 className="site-footer__heading">Contact us</h2>
            <a href={`mailto:${CONTACT.email}`} className="site-footer__contact-link site-footer__contact-link--email">
              <MailIcon size={24} withFolds className="site-footer__contact-icon site-footer__contact-icon--offset" />
              <span>{CONTACT.email}</span>
            </a>
            <a href={CONTACT.phoneHref} className="site-footer__contact-link site-footer__contact-link--phone">
              <PhoneIcon size={24} className="site-footer__contact-icon" />
              <span>{CONTACT.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>

      <div className="site-footer__bottom">
        <span>All Rights Reserved.</span>
        <span className="site-footer__copyright">
          <CopyrightIcon />
          {COPYRIGHT_TEXT}
        </span>
      </div>
    </footer>
  );
}
