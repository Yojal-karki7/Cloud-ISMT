import ContactForm from "../components/ContactForm";
export const metadata = { title: "Contact" };

export default function Contact() {
  return (
    <>
      <h1>Speak with the college team.</h1>
      <div className="two">
        <div className="item">
          <h2>Contact details</h2>
          <p><strong>Email</strong><br />hello@ismtcollege.example</p>
          <p><strong>Phone</strong><br />+977-XXXXXXXXXX</p>
          <p><strong>Address</strong><br />123 Sample Road, Kathmandu, Nepal</p>
          <p><strong>Opening hours</strong><br />Sunday to Friday, 9:00 am to 5:00 pm</p>
        </div>
        <ContactForm />
      </div>
    </>
  );
}
