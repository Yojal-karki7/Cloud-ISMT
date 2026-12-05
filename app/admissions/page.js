import Link from "next/link";
export const metadata = { title: "Admissions" };

export default function Admissions() {
  return (
    <>
      <h1>Apply in four clear steps.</h1>
      <ol className="steps">
        <li><strong>Choose your programme</strong>Review the pathways and pick the one that fits your goals.</li>
        <li><strong>Complete your application</strong>Share your details, academic record and supporting documents.</li>
        <li><strong>Attend a review</strong>The admissions team may contact you for a short interview or follow-up.</li>
        <li><strong>Receive your offer</strong>Accept your place and complete enrolment before classes start.</li>
      </ol>
      <div className="btns"><Link className="btn" href="/contact">Ask the admissions team</Link></div>
    </>
  );
}
