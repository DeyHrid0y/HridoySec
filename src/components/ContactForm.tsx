"use client";

import { FormEvent, useState } from "react";
import { Send, CheckCircle2 } from "lucide-react";

export default function ContactForm() {
  const [sent, setSent] = useState(false);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
  }
  return (
    <form className="contact-form panel" onSubmit={submit}>
      <div className="form-row">
        <label>Your name<input required name="name" placeholder="Jane Smith" /></label>
        <label>Email address<input required type="email" name="email" placeholder="jane@example.com" /></label>
      </div>
      <label>Subject<input required name="subject" placeholder="Let's connect" /></label>
      <label>Message<textarea required name="message" rows={5} placeholder="Write your message..." /></label>
      <button className="button button-primary" type="submit"><Send size={16} /> Send message</button>
      {sent && <p className="form-note"><CheckCircle2 size={17} /> Demo submitted locally. Connect a form backend before publishing.</p>}
      <p className="muted tiny">This starter form does not transmit or store messages.</p>
    </form>
  );
}
