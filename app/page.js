import Link from "next/link";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div>
          <h1>Study in a practical, student-focused learning environment.</h1>
          <p>
            ISMT College offers pathways in computing, business, networking and
            community studies, built around real work tasks and guided support.
          </p>
          <div className="btns">
            <Link className="btn" href="/admissions">Check how to apply</Link>
            <Link className="btn alt" href="/programmes">View programmes</Link>
          </div>
        </div>
        <aside className="panel" aria-labelledby="tl">
          <h2 id="tl">Application timeline</h2>
          <dl>
            <dt>Open now</dt><dd>Applications for the next intake are being accepted.</dd>
            <dt>Priority review</dt><dd>Apply before the published closing date.</dd>
            <dt>Classes begin</dt><dd>January 2027.</dd>
          </dl>
        </aside>
      </section>
      <div className="grid">
        <div className="item accent"><h3>Practical learning</h3><p>Classroom theory linked to labs, group projects and applied assignments.</p></div>
        <div className="item accent"><h3>Supportive teaching</h3><p>Tutors guide you through planning, mentoring and progression decisions.</p></div>
        <div className="item accent"><h3>Community</h3><p>A welcoming campus where students build confidence and professional habits.</p></div>
      </div>
    </>
  );
}
