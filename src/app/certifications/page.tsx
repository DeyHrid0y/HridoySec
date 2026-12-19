import SectionHeading from "@/components/SectionHeading";
import { certifications } from "@/data/site";
import { Award, BookOpen } from "lucide-react";

export default function Certifications() {
  return <section className="page-section light-section"><div className="wrap"><SectionHeading eyebrow="LEARNING / 05" title="Education & credentials." text="Courses, certifications and learning milestones will be listed here as they are completed and verified." /><div className="credential-grid">{certifications.map((item) => <article className="credential-card" key={item.title}><div className="credential-icon"><Award size={25} /></div><span className="eyebrow">CREDENTIAL PLACEHOLDER</span><h2>{item.title}</h2><p>{item.issuer} · {item.date}</p><p className="muted">{item.note}</p></article>)}</div><div className="note-box"><BookOpen size={20} /><p>Also add your university details, relevant coursework, workshops and genuine academic achievements here.</p></div></div></section>;
}
