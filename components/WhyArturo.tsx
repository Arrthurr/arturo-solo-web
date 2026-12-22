import Image from 'next/image';
export default function WhyArturo() {
  return (
    <section id="team" className="split">
      <div className="portrait">
        <Image
          src="/arthur-turnbull@2x.jpg"
          width={3648}
          height={4544}
          sizes="(max-width:780px) 66vw, 32vw"
          alt="Arthur Turnbull"
        />
      </div>
      <div>
        <div className="tag">Arthur Turnbull · Founder</div>
        <h2>
          You’ll work with the person <em>building it.</em>
        </h2>
        <p>
          I’ve spent more than 25 years working with small businesses and
          nonprofits. I know how a spreadsheet someone put together one
          afternoon can become the thing the whole office depends on.
        </p>
        <p>
          When that spreadsheet and your other software disagree, somebody on
          your team knows which number to trust and why. That’s who I want to
          sit down with.
        </p>
        <p>
          From that first conversation through launch, you’ll work directly with
          me. I use AI to explore ideas, write code and test my work. I make the
          design decisions and take responsibility for what I build.
        </p>
        <b>
          <a href="#contact">Let’s talk ↓</a>
        </b>
      </div>
    </section>
  );
}
