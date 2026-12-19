import SectionHeading from "@/components/SectionHeading";
import ContactForm from "@/components/ContactForm";
import { site } from "@/data/site";
import { Github, Linkedin, Mail, MapPin } from "lucide-react";

export default function Contact() {
  return <section className="page-section dark-section"><div className="wrap"><SectionHeading eyebrow="CONTACT / 06" title="Let's connect." text="Have a project idea, learning resource or opportunity to share? I'd be glad to hear from you." /><div className="contact-layout"><div className="contact-aside"><h2>Start a conversation.</h2><p className="muted">I'm open to connecting with fellow learners, developers and people working in technology.</p><a href={`mailto:${site.email}`} className="contact-item"><Mail />{site.email}</a><a href={site.github} target="_blank" rel="noreferrer" className="contact-item"><Github />GitHub profile</a><a href={site.linkedin} target="_blank" rel="noreferrer" className="contact-item"><Linkedin />LinkedIn profile</a><div className="contact-item"><MapPin />{site.location}</div></div><ContactForm /></div></div></section>;
}
