import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ContactForm from '@/components/ContactForm';

export const metadata = {
  title: 'Talk to Arthur',
  description:
    'Tell me what someone asked and what it took to give them an answer. I’ll reply personally within one business day.',
};

export default async function Contact({ searchParams }: PageProps<'/contact'>) {
  const service =
    (await searchParams).service === 'workaround-review'
      ? 'workaround-review'
      : 'free-conversation';
  return (
    <div className="studio">
      <Header />
      <main className="wrap">
        <div className="split">
          <div>
            <div className="tag">Talk to Arthur</div>
            <h1>What’s hard to answer right now?</h1>
            <p>
              Tell me what someone asked and what it took to give them an
              answer. A few sentences are plenty.
            </p>
            <p>I’ll reply personally within one business day.</p>
            <p>
              <a href="mailto:start@arturosolo.com">start@arturosolo.com</a>
            </p>
          </div>
          <ContactForm key={service} initialService={service} />
        </div>
      </main>
      <Footer />
    </div>
  );
}
