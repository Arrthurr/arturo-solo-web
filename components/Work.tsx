import { VisitDemo, BooksDemo } from './Demos';
export default function Work() {
  return (
    <section id="work">
      <h2>Here’s what that looks like.</h2>
      <article>
        <div>
          <div className="tag">CampusAccess · Published for DMDL</div>
          <h3>Did the provider make it to the school?</h3>
          <p>
            The schedule tells you who’s supposed to be there. The office at
            DMDL needed to know who actually showed up and how long they stayed.
          </p>
          <p>
            Providers used to fill out one form when they arrived and another
            when they left. With CampusAccess, they check in and out on their
            phones. The office sees both times together in one visit record.
          </p>
          <details>
            <summary>Why I built the mobile app twice</summary>
            <p>
              About 40 people used the first version, which ran in a browser.
              Providers expected it to keep track of their location when they
              put their phones away. On an iPhone, the browser couldn’t do that.
            </p>
            <p>
              So I built apps for iPhone and Android. The office team kept the
              web portal they were already using.
            </p>
          </details>
        </div>
        <VisitDemo />
      </article>
      <article>
        <div>
          <div className="tag">Joy for Books · Beta</div>
          <h3>How many books can we promise the next school?</h3>
          <p>
            Counting the books on the shelf only gets you so far. Some of them
            are already spoken for.
          </p>
          <p>
            At Joy for Books, staff had to compare school requests with a
            separate inventory list. Now, as soon as they reserve books for one
            classroom, they can see how many are still available for the next
            one.
          </p>
          <details>
            <summary>Why shipping a book doesn’t change that answer</summary>
            <p>
              Say you’ve set aside 24 books for a teacher. You’ve already taken
              those copies out of the count you can offer other schools. When
              you ship the box, only the shelf count and the reserved count go
              down.
            </p>
            <p>
              My wife, Joy Triche, founded Joy for Books. I built this
              application for her nonprofit as a volunteer.
            </p>
          </details>
        </div>
        <BooksDemo />
      </article>
    </section>
  );
}
