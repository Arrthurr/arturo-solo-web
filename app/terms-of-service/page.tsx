import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'Terms governing use of the Arturo Solo LLC website.',
};

export default function TermsOfServicePage() {
  return (
    <div className="studio">
      <Header />

      <main className="wrap">
        <div className="split reading">
          <div className="document-title">
            <h1>Terms of Service</h1>
            <p className="tag">Last updated: December 23, 2026</p>
          </div>
          <div className="legal-copy">
            <h2>1. Agreement</h2>
            <p>
              By accessing arturosolo.com, you agree to these Terms of Service.
              If you do not agree, please do not use this site.
            </p>

            <h2>2. Services described</h2>
            <p>
              This website describes the custom software services offered by
              Arturo Solo LLC, including free conversations, Workaround Reviews,
              application design, software development, and ongoing support.
              Content on this site is informational and is not a binding offer.
              A Workaround Review or application design is booked when we
              confirm it is a good fit and you pay the invoice. Software
              development and ongoing support begin only after we both sign a
              separate written agreement.
            </p>

            <h2>3. Contact submissions</h2>
            <p>
              Submitting the contact form does not create a client relationship.
              We will respond in good faith but reserve the right to decline
              engagements that are not a fit.
            </p>

            <h2>4. Intellectual property</h2>
            <p>
              Site content, branding, and copy are owned by Arturo Solo LLC
              unless otherwise noted. You may not reproduce site content for
              commercial purposes without written permission.
            </p>

            <h2>5. Disclaimer</h2>
            <p>
              Information on this site is provided &ldquo;as is&rdquo; without
              warranties of any kind. We do not guarantee specific business
              outcomes from the services or software described on this site.
            </p>

            <h2>6. Limitation of liability</h2>
            <p>
              To the fullest extent permitted by law, Arturo Solo LLC is not
              liable for indirect, incidental, or consequential damages arising
              from use of this website.
            </p>

            <h2>7. Governing law</h2>
            <p>
              These terms are governed by the laws of the State of Arizona,
              United States.
            </p>

            <h2>8. Contact</h2>
            <p>
              Questions about these terms:{' '}
              <a href="mailto:start@arturosolo.com">start@arturosolo.com</a>
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
