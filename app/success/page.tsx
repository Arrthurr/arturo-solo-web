import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'Thanks for getting in touch',
  robots: { index: false },
};

export default function Success() {
  return (
    <div className="studio">
      <Header />
      <main className="wrap">
        <div className="hero">
          <div>
            <h1>Thanks for getting in touch.</h1>
            <p>
              I’ve got your message. I’ll reply personally within one business
              day.
            </p>
            <Link href="/">← Back to the homepage</Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
