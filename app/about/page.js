export const metadata = { title: "About" };

export default function About() {
  return (
    <>
      <h1>Clear pathways into work and study.</h1>
      <p>
        ISMT College is presented here as a sample institution for a cloud computing
        coursework project. The focus is on clear academic pathways, accessible
        student support and a community that values practical progress.
      </p>
      <div className="grid">
        <div className="item"><h3>Practical learning</h3><p>Students connect classroom study to work-ready tasks and group projects.</p></div>
        <div className="item"><h3>Supportive teaching</h3><p>Faculty and support teams guide students through each stage of study.</p></div>
        <div className="item"><h3>Community and wellbeing</h3><p>Events, mentoring and student services help everyone feel part of the college.</p></div>
      </div>
      <p className="note">All content on this site is fictional and for demonstration only.</p>
    </>
  );
}
