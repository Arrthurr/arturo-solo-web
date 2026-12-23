import Link from 'next/link';
import Image from 'next/image';
export default function Hero() {
  return (
    <section className="hero">
      <div>
        <div className="tag">Custom business software</div>
        <h1>
          You shouldn&apos;t have to ask around{' '}
          <em>to know what&apos;s going on.</em>
        </h1>
        <p>
          Did the work get done? Do we have enough inventory? Can we take on
          another commitment?
        </p>
        <p>
          I&apos;m Arthur. I build software that helps your team answer those
          questions as part of doing the work.
        </p>
        <div className="actions">
          <Link className="cta" href="/contact">
            Start a free conversation ↗
          </Link>
          <a href="#work">See the work ↓</a>
        </div>
      </div>
      <figure className="visual">
        <Image
          className="art"
          src="/shared-record.svg"
          width={540}
          height={480}
          loading="eager"
          alt="A spreadsheet, calendar and request form connected to one application"
        />
        <figcaption>Separate tools, one shared record</figcaption>
      </figure>
    </section>
  );
}
