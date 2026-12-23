import Link from 'next/link';
export default function Services() {
  return (
    <>
      <section className="split" id="process">
        <div>
          <div className="tag">How it works</div>
          <h2>Show me the last time it happened.</h2>
        </div>
        <div className="steps">
          <div>
            <b>
              <em>01</em>What were you trying to find out?
            </b>
            <p>
              Walk me through what you checked and who you called. If I think
              you can solve it with a tool you already have, I’ll tell you.
            </p>
            <p className="review-copy">
              If you need something to show whoever approves the budget, book a
              Workaround Review. In 90 minutes with the person who does the job,
              I’ll map the workaround and what you’ve already tried. Within
              three business days you’ll get a written recommendation: a simpler
              fix, a tool to buy or configure, or a build worth designing, with
              a price range if it is.
            </p>
          </div>
          <div>
            <b>
              <em>02</em>What would make that easier?
            </b>
            <p>
              If a custom application makes sense, we’ll figure out where the
              answer first becomes clear and how to capture it right then. I’ll
              sketch the screens and give you a price before you decide whether
              to build.
            </p>
          </div>
          <div>
            <b>
              <em>03</em>Does it work on a messy day?
            </b>
            <p>
              I’ll build a version your team can try. What if a school changes
              its request after you’ve packed the box? We’ll work through cases
              like that together before launch.
            </p>
          </div>
          <div>
            <b>
              <em>04</em>Who takes care of it after launch?
            </b>
            <p>
              I can look after the software for you or hand it over to your
              team. If you want to add something later, we’ll agree on the work
              and the price first.
            </p>
          </div>
        </div>
      </section>
      <section className="split" id="services">
        <div>
          <div className="tag">Pricing</div>
          <h2>What should you budget?</h2>
          <p>
            Start with a free conversation, or a <strong>$500</strong>{' '}
            Workaround Review if you want a written recommendation. The review
            fee counts toward design if you book it within 30 days. If we decide
            to work together, application design costs <strong>$3,500</strong>.
          </p>
          <div className="actions entry-options">
            <Link className="cta" href="/contact">
              Start a free conversation ↗
            </Link>
            <Link href="/contact?service=workaround-review">
              Request a Workaround Review · $500 ↗
            </Link>
          </div>
        </div>
        <div className="steps">
          <div>
            <b>What you get with design</b>
            <p>
              You’ll get sketches of the screens, a plan for how the software
              will work and a quote to build it. You can stop there.
            </p>
          </div>
          <div>
            <b>$15,000–$35,000 from design to launch</b>
            <p>
              That range includes the $3,500 design fee. Where your project
              falls depends in part on which systems we need to connect and what
              records we need to move.
            </p>
          </div>
          <div>
            <b>Ongoing support is up to you</b>
            <p>
              If you’d like me to handle hosting, backups, security updates or
              fixes, I’ll tell you what that covers and quote it separately
              before you commit to the project.
            </p>
          </div>
        </div>
      </section>
      <section id="contact">
        <h2>What do you wish you could answer on the spot?</h2>
        <Link href="/contact" className="cta">
          Start a free conversation ↗
        </Link>
      </section>
    </>
  );
}
