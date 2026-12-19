import SectionHeading from "@/components/SectionHeading";
import { site } from "@/data/site";
import { GraduationCap, Compass, Lightbulb } from "lucide-react";

export default function About() {
  return <section className="page-section light-section"><div className="wrap"><SectionHeading eyebrow="ABOUT / 01" title="A little about me." text="A student, a builder, and a curious learner working toward a career in cybersecurity." />
    <div className="about-layout"><div className="about-monogram"><span>HD</span><small>LEARN · BUILD · SECURE</small></div><div className="about-copy"><p className="lead">Hello! I'm {site.name}, a Computer Science student from {site.location}.</p><p className="body-copy">I'm interested in the intersection of web development and cybersecurity. Right now, I'm strengthening my programming, networking and web fundamentals while learning how security issues happen and how developers can prevent them.</p><p className="body-copy">I value consistency, ethical practice and clear documentation. I want this space to grow alongside my skills — with real projects, honest learning notes and evidence of what I can do.</p><div className="info-list"><div><GraduationCap /><span><b>Education</b><small><a href={site.universityUrl} target="_blank" rel="noopener noreferrer" className="inline-link">{site.university}</a></small></span></div><div><Compass /><span><b>Current direction</b><small>Web application security</small></span></div><div><Lightbulb /><span><b>Learning mindset</b><small>Build, test responsibly, reflect</small></span></div></div></div></div>
  </div></section>;
}
