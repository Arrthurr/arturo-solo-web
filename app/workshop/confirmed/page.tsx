import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Thank you for joining the workshop',
  description: 'Thank you for joining Decide Before You Build. The workshop has ended.',
};

export default function WorkshopConfirmedPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-32">
        <section className="section-padding">
          <div className="container mx-auto max-w-2xl">
            <p className="text-sm uppercase tracking-widest text-gray-500 mb-6">
              Decide Before You Build
            </p>
            <h1 className="heading-lg mb-8">Thank you for joining the workshop.</h1>
            <p className="text-xl text-gray-600 mb-8 font-display">
              The workshop has ended. I hope the Six Paths helped you decide what to do next.
            </p>
            <p className="mb-8 text-sm text-gray-600">
              Questions about your purchase? Email start@arturosolo.com with your receipt.
            </p>
            <Link href="/" className="btn-primary">
              Back to homepage
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
