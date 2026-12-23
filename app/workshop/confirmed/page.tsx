import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Workshop confirmation',
  description: 'You are in for Decide Before You Build.',
};

export default function WorkshopConfirmedPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-32">
        <section className="section-padding">
          <div className="container mx-auto max-w-2xl">
            <p className="text-sm uppercase tracking-widest text-gray-500 mb-6">
              You&apos;re in
            </p>
            <h1 className="heading-lg mb-8">See you at the workshop.</h1>
            <p className="text-xl text-gray-600 mb-8 font-display">
              I&apos;ll send the virtual join details to the email you used at checkout. Bring one
              broken case. We will score it on the Six Paths.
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
