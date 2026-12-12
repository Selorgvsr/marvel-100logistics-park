import { Link } from 'react-router-dom';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { APP_NAME, CONTACT, ROUTES } from '@/utils/constants';

export default function Terms() {
  useDocumentTitle('Terms and Conditions');

  return (
    <article className="legal">
      <div className="legal__inner">
        <h1 className="legal__title">Terms and Conditions</h1>
        <p className="legal__meta">Effective 11 December 2026. These terms apply to {APP_NAME}.</p>

        <section className="legal__section" aria-labelledby="terms-introduction">
          <h2 className="legal__heading" id="terms-introduction">
            1. Introduction
          </h2>
          <p className="legal__text">
            {APP_NAME} (&ldquo;we&rdquo;, &ldquo;us&rdquo;) plans, develops, leases, and manages A-grade warehousing
            and logistics parks, principally in and around Chennai. This website describes our land, build, rent and
            lease, buy, sell, project, sustainability, and rooftop solar services, and lets you send an enquiry or
            create an account.
          </p>
          <p className="legal__text">
            These terms govern your use of the website and of any account you open on it. They do not replace a lease,
            sale agreement, or other written contract for a property. By using the website you agree to these terms and
            to the laws of India that apply to that use, including the Information Technology Act, 2000 and, where it
            applies to personal data you give us, the Digital Personal Data Protection Act, 2023.
          </p>
        </section>

        <section className="legal__section" aria-labelledby="terms-services">
          <h2 className="legal__heading" id="terms-services">
            2. Information about our services
          </h2>
          <p className="legal__text">
            Pages on this website describe land parcels, warehouse construction, leasing and asset management, parks
            near the Chennai–Bengaluru corridor, Oragadam, Periyapalaiyam, and other GST and logistics clusters, and
            related sustainability measures such as rooftop solar. Areas, locations, stages of completion, yields, and
            similar figures are general information. They can change and they are not an offer, a reservation, or a
            promise that a particular unit is available.
          </p>
          <p className="legal__text">
            A decision to lease, buy, or sell should be based on a site visit, documents we share with you, and a
            written agreement, not on the website alone.
          </p>
        </section>

        <section className="legal__section" aria-labelledby="terms-enquiries">
          <h2 className="legal__heading" id="terms-enquiries">
            3. Enquiries and site visits
          </h2>
          <p className="legal__text">
            When you contact us, you ask us to respond about land, warehousing, leasing, or an investment. We may
            accept or decline that request. Asking for a site visit does not hold a unit for you. Please give your
            real name and contact details so we can reply.
          </p>
        </section>

        <section className="legal__section" aria-labelledby="terms-accounts">
          <h2 className="legal__heading" id="terms-accounts">
            4. Accounts
          </h2>
          <p className="legal__text">
            An account is for investors and occupiers who want to follow enquiries and site visits. You agree to:
          </p>
          <ul className="legal__list">
            <li>provide accurate registration details and keep them up to date;</li>
            <li>choose a password that meets the rules shown on the registration page, and keep it confidential;</li>
            <li>tell us promptly at {CONTACT.email} if you believe someone else has used your account.</li>
          </ul>
          <p className="legal__text">
            You are responsible for activity under your account until you tell us it has been compromised. We may
            suspend or close an account that is unused, inaccurate, or used in breach of these terms.
          </p>
        </section>

        <section className="legal__section" aria-labelledby="terms-transactions">
          <h2 className="legal__heading" id="terms-transactions">
            5. Leases, sales, and payments
          </h2>
          <p className="legal__text">
            Rent, deposits, sale consideration, fit-out, maintenance, and timelines are agreed only in a written
            contract between the parties. This website does not collect lease rent or purchase money. Pay those amounts
            only as the signed agreement and our written instructions specify.
          </p>
          <p className="legal__text">
            If a payment is late, or a party does not meet a condition of that contract, the consequences are those
            set out in the contract, not in these website terms.
          </p>
        </section>

        <section className="legal__section" aria-labelledby="terms-use">
          <h2 className="legal__heading" id="terms-use">
            6. Acceptable use
          </h2>
          <p className="legal__text">You must not:</p>
          <ul className="legal__list">
            <li>use the website for anything unlawful under Indian law;</li>
            <li>attempt to access another person&apos;s account, our systems, or data you are not authorised to see;</li>
            <li>send malware, or interfere with the website so that other people cannot use it;</li>
            <li>submit false enquiries, or pretend to represent {APP_NAME};</li>
            <li>copy or republish our photographs, plans, or text for your own commercial use without our written consent.</li>
          </ul>
          <p className="legal__text">
            Entry to a park or warehouse is allowed only with our permission and on the conditions we give you at the
            time, including safety rules on site. Misuse of the website or of a site visit may lead us to refuse
            further access.
          </p>
        </section>

        <section className="legal__section" aria-labelledby="terms-ip">
          <h2 className="legal__heading" id="terms-ip">
            7. Intellectual property
          </h2>
          <p className="legal__text">
            The Marvel 100 name and logo, page design, text, photographs, icons, and other material on this website
            belong to us or to our licensors. You may view the site and share links to its pages. You may not copy,
            adapt, or distribute the material for a commercial purpose unless we agree in writing.
          </p>
        </section>

        <section className="legal__section" aria-labelledby="terms-privacy">
          <h2 className="legal__heading" id="terms-privacy">
            8. Information you give us
          </h2>
          <p className="legal__text">
            We use the name, email address, phone number, and message you submit so we can answer you, arrange a
            visit, and run your account. We do not sell that information. Our{' '}
            <Link to={ROUTES.privacy}>Privacy Policy</Link> explains what we collect and the choices you have. Do not
            send identity documents, bank details, or title papers through a general email. If a transaction needs
            those documents, we will tell you how to send them.
          </p>
          <p className="legal__text">
            You are responsible for keeping your own login details safe. We take reasonable care of information held
            on this website, consistent with a business site of this kind. We do not claim a particular security
            certification on the strength of these terms.
          </p>
        </section>

        <section className="legal__section" aria-labelledby="terms-availability">
          <h2 className="legal__heading" id="terms-availability">
            9. Availability of the website
          </h2>
          <p className="legal__text">
            We aim to keep the website available, but access can be interrupted by maintenance, hosting or network
            failures, or other events outside our control. Warehouse operations, access to a park, and any uptime of
            building services are covered by the relevant lease or sale agreement, not by these website terms.
          </p>
        </section>

        <section className="legal__section" aria-labelledby="terms-liability">
          <h2 className="legal__heading" id="terms-liability">
            10. Liability
          </h2>
          <p className="legal__text">
            To the extent Indian law allows, we are not liable for loss that comes from relying only on general
            website content, or from a failure of a third-party network or service. Nothing in these terms limits
            liability that the law does not allow us to limit, including liability for fraud.
          </p>
          <p className="legal__text">
            You agree to be responsible for any claim that arises from your misuse of the website, your breach of
            these terms, or information you submit that infringes someone else&apos;s rights.
          </p>
        </section>

        <section className="legal__section" aria-labelledby="terms-law">
          <h2 className="legal__heading" id="terms-law">
            11. Governing law
          </h2>
          <p className="legal__text">
            These terms are governed by the laws of India. The courts at Chennai, Tamil Nadu have jurisdiction over
            disputes about use of this website. A dispute about a lease, sale, or other property contract is governed
            by that contract.
          </p>
        </section>

        <section className="legal__section" aria-labelledby="terms-changes">
          <h2 className="legal__heading" id="terms-changes">
            12. Changes to these terms
          </h2>
          <p className="legal__text">
            We may update these terms by publishing a new version on this page and changing the effective date. If a
            change materially affects registered accounts, we may also write to the email address on the account.
            Using the website after the new date means you accept the updated terms. If you do not agree, stop using
            the website and ask us to close your account.
          </p>
        </section>

        <section className="legal__section" aria-labelledby="terms-contact">
          <h2 className="legal__heading" id="terms-contact">
            13. Contact
          </h2>
          <p className="legal__text">
            Questions about these terms can be sent to{' '}
            <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a> or by phone at{' '}
            <a href={CONTACT.phoneHref}>{CONTACT.phoneDisplay}</a>. You can also use the{' '}
            <Link to={ROUTES.contact}>contact page</Link>.
          </p>
        </section>
      </div>
    </article>
  );
}
