import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Thank you for joining the workshop',
  description:
    'Thank you for joining Decide Before You Build. The workshop has ended.',
};

export default function WorkshopConfirmedPage() {
  return (
    <div className="studio">
      <Header />
      <main className="wrap">
        <div className="reading max-w-3xl">
          <div className="tag">Decide Before You Build</div>
          <h1>Thank you for joining the workshop.</h1>
          <p>
            The workshop has ended. I hope the Six Paths helped you decide what
            to do next.
          </p>
          <p>
            Questions about your purchase? Email start@arturosolo.com with your
            receipt.
          </p>
          <Link href="/" className="cta inline-block mt-8 text-base">
            Back to homepage
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
