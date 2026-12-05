"use client";
import { useState } from "react";

export default function ContactForm() {
  const [sent, setSent] = useState(false);
  return (
    <form onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
      <label>Name<input name="name" required autoComplete="name" /></label>
      <label>Email<input name="email" type="email" required autoComplete="email" /></label>
      <label>Subject<input name="subject" required /></label>
      <label>Message<textarea name="message" rows="5" required /></label>
      <button className="btn" type="submit">Send message</button>
      {sent && <p className="ok" role="status">Demo only: your message was not sent or stored.</p>}
    </form>
  );
}
