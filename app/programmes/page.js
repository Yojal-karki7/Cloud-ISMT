import Link from "next/link";
export const metadata = { title: "Programmes" };

const programmes = [
  ["Computing", "Programming, databases and software projects with a strong lab component."],
  ["Business Management", "Leadership, operations, communication and decision-making skills."],
  ["Network Engineering", "Networks, systems support and cloud infrastructure in hands-on labs."],
  ["Digital Marketing", "Campaign planning, content strategy and customer engagement."],
  ["Health and Community Studies", "Person-centred care and community wellbeing through applied learning."],
];

export default function Programmes() {
  return (
    <>
      <h1>Programmes built around practical progress.</h1>
      <p>Choose a pathway that matches your interests and the work you want to do next.</p>
      <div className="grid">
        {programmes.map(([name, text]) => (
          <div className="item accent" key={name}><h3>{name}</h3><p>{text}</p></div>
        ))}
      </div>
      <div className="btns"><Link className="btn" href="/admissions">Start your application</Link></div>
    </>
  );
}
