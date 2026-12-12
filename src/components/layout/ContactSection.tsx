import { MailIcon, PhoneIcon } from '@/assets/icons';
import { CONTACT } from '@/utils/constants';

/** "Contact Us" band shown at the bottom of every site page. */
export function ContactSection() {
  return (
    <section className="contact" aria-labelledby="contact-heading">
      <div className="contact__inner">
        <h2 id="contact-heading" className="contact__title">
          Contact Us
        </h2>
        <p className="contact__text">Talk to our team about land, warehousing, leasing or investment opportunities.</p>
        <div className="contact__cards">
          <a href={`mailto:${CONTACT.email}`} className="contact__card">
            <span className="contact__icon">
              <MailIcon size={26} />
            </span>
            <span className="contact__details">
              <span className="contact__label">Email</span>
              <span className="contact__value contact__value--wrap">{CONTACT.email}</span>
            </span>
          </a>
          <a href={CONTACT.phoneHref} className="contact__card">
            <span className="contact__icon">
              <PhoneIcon size={24} />
            </span>
            <span className="contact__details">
              <span className="contact__label">Phone</span>
              <span className="contact__value">{CONTACT.phoneDisplay}</span>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
