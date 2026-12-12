import { Link } from 'react-router-dom';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { APP_NAME, CONTACT, ROUTES } from '@/utils/constants';

export default function Privacy() {
  useDocumentTitle('Privacy Policy');

  return (
    <article className="legal">
      <div className="legal__inner">
        <h1 className="legal__title">Privacy Policy</h1>
        <p className="legal__meta">Effective 11 December 2026. This policy applies to {APP_NAME}.</p>

        <section className="legal__section" aria-labelledby="privacy-introduction">
          <h2 className="legal__heading" id="privacy-introduction">
            1. Introduction
          </h2>
          <p className="legal__text">
            {APP_NAME} (&ldquo;we&rdquo;, &ldquo;us&rdquo;) plans, develops, leases, and manages A-grade warehousing
            and logistics parks, principally in and around Chennai. This policy explains what personal information the
            website collects, why we use it, and the choices you have.
          </p>
          <p className="legal__text">
            It covers this website, including enquiries you send us and any account you create. It does not replace
            the privacy terms in a lease, sale agreement, or other written contract. Those documents govern
            information exchanged for that transaction. Use of the website is also covered by our{' '}
            <Link to={ROUTES.terms}>Terms and Conditions</Link>.
          </p>
          <p className="legal__text">
            We handle personal information in line with the laws of India that apply to us, including the Information
            Technology Act, 2000 and the Digital Personal Data Protection Act, 2023.
          </p>
        </section>

        <section className="legal__section" aria-labelledby="privacy-collect">
          <h2 className="legal__heading" id="privacy-collect">
            2. Information we collect
          </h2>
          <p className="legal__text">We collect only what this website actually asks for or what you choose to send.</p>
          <ul className="legal__list">
            <li>
              <strong>Account details.</strong> If you register, we collect your name, email address, and password.
              Signing in uses your email address and password.
            </li>
            <li>
              <strong>Enquiries.</strong> If you email or call us about land, warehousing, leasing, a site visit, or
              an investment, we receive the contact details and the message you send.
            </li>
            <li>
              <strong>Transaction records.</strong> If a discussion becomes a lease, sale, or other contract, we keep
              the contact and property details needed for that contract.
            </li>
            <li>
              <strong>Technical records.</strong> Like most websites, the service that hosts these pages may record
              the IP address, browser type, and time of a visit in ordinary server logs. We do not run advertising or
              analytics trackers on this site.
            </li>
          </ul>
          <p className="legal__text">
            Do not email identity documents, bank details, or title papers unless we have asked you to send them for a
            specific transaction and told you how to do so.
          </p>
        </section>

        <section className="legal__section" aria-labelledby="privacy-use">
          <h2 className="legal__heading" id="privacy-use">
            3. How we use it
          </h2>
          <p className="legal__text">We use this information to:</p>
          <ul className="legal__list">
            <li>create and protect your account, and show your dashboard;</li>
            <li>reply to questions about our parks, land, construction, leasing, buying, or selling;</li>
            <li>arrange site visits and prepare the written agreements a transaction needs;</li>
            <li>keep this website working and look into misuse or a security problem;</li>
            <li>meet a legal duty, such as a record we must retain for tax or a dispute.</li>
          </ul>
          <p className="legal__text">
            We do not sell personal information, and we do not use it to build advertising profiles.
          </p>
        </section>

        <section className="legal__section" aria-labelledby="privacy-storage">
          <h2 className="legal__heading" id="privacy-storage">
            4. Accounts on your browser
          </h2>
          <p className="legal__text">
            When you sign in, this website stores your session in your browser so you stay signed in when you move
            between pages. That record holds your name, email address, and a sign-in token. It stays on that browser
            until you sign out or clear the site&apos;s stored data. It is not used to follow you across other
            websites.
          </p>
        </section>

        <section className="legal__section" aria-labelledby="privacy-sharing">
          <h2 className="legal__heading" id="privacy-sharing">
            5. Who we share it with
          </h2>
          <p className="legal__text">We share personal information only when there is a reason connected to our work:</p>
          <ul className="legal__list">
            <li>staff and advisers who need it to answer you or to progress a lease, sale, or site visit;</li>
            <li>
              a hosting, email, or professional service that we use to run the website or a transaction, and only for
              that purpose;
            </li>
            <li>a buyer, seller, or occupier who is the other party to a transaction you have asked us to pursue;</li>
            <li>a court, regulator, or other authority when the law requires it.</li>
          </ul>
          <p className="legal__text">We do not give your details to unrelated third parties for their own marketing.</p>
        </section>

        <section className="legal__section" aria-labelledby="privacy-cookies">
          <h2 className="legal__heading" id="privacy-cookies">
            6. Cookies and similar tools
          </h2>
          <p className="legal__text">
            This website does not set analytics cookies or advertising cookies, and it does not embed a third-party
            tracker. Your sign-in session is stored as browser data for this site only, as described above. You can
            remove it by signing out or by clearing stored data for this website in your browser. Blocking all storage
            will stop the account pages from remembering that you are signed in.
          </p>
        </section>

        <section className="legal__section" aria-labelledby="privacy-retention">
          <h2 className="legal__heading" id="privacy-retention">
            7. How long we keep it
          </h2>
          <p className="legal__text">
            We keep account details while the account is open. We keep enquiry messages for as long as we need them to
            respond and, if you go further, to negotiate or perform a contract. We keep records of a completed lease
            or sale for the period that contract and Indian law require. When information is no longer needed, we
            delete it or reduce it so that it no longer identifies you, unless we must retain it for a legal claim.
          </p>
        </section>

        <section className="legal__section" aria-labelledby="privacy-rights">
          <h2 className="legal__heading" id="privacy-rights">
            8. Your choices
          </h2>
          <p className="legal__text">
            You may ask us what personal information we hold about you, ask us to correct it, or ask us to delete it
            where the law allows. You may also ask us to close your account, or raise a concern about how we have
            handled your information. Email {CONTACT.email} with enough detail for us to find the right record. We may
            need to confirm that the request comes from you.
          </p>
          <p className="legal__text">
            We may refuse a request where the law allows us to, for example where we must keep a contract record or
            where the request would reveal someone else&apos;s information. If you are not satisfied with our reply,
            you may approach the authority designated under the Digital Personal Data Protection Act, 2023.
          </p>
        </section>

        <section className="legal__section" aria-labelledby="privacy-security">
          <h2 className="legal__heading" id="privacy-security">
            9. Security
          </h2>
          <p className="legal__text">
            We limit account and enquiry information to the people who need it for the purposes above, and we expect
            you to keep your password private. Do not send your password by email. This is a business website for
            warehousing enquiries. It is not a data-centre service, and these terms are not a claim that we hold a
            particular security certification.
          </p>
        </section>

        <section className="legal__section" aria-labelledby="privacy-law">
          <h2 className="legal__heading" id="privacy-law">
            10. Governing law
          </h2>
          <p className="legal__text">
            This policy is governed by the laws of India. The courts at Chennai, Tamil Nadu have jurisdiction over
            disputes about personal information collected through this website.
          </p>
        </section>

        <section className="legal__section" aria-labelledby="privacy-changes">
          <h2 className="legal__heading" id="privacy-changes">
            11. Changes to this policy
          </h2>
          <p className="legal__text">
            We may update this policy by publishing a new version on this page and changing the effective date. If a
            change materially affects registered accounts, we may also write to the email address on the account.
            Continuing to use the website after that date means you accept the updated policy.
          </p>
        </section>

        <section className="legal__section" aria-labelledby="privacy-contact">
          <h2 className="legal__heading" id="privacy-contact">
            12. Contact
          </h2>
          <p className="legal__text">
            Privacy questions and requests can be sent to <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a> or
            by phone at <a href={CONTACT.phoneHref}>{CONTACT.phoneDisplay}</a>. You can also use the{' '}
            <Link to={ROUTES.contact}>contact page</Link>.
          </p>
        </section>
      </div>
    </article>
  );
}
