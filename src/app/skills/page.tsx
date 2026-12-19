import SectionHeading from "@/components/SectionHeading";
import { skills } from "@/data/site";
import { Braces, Globe, Shield, Wrench } from "lucide-react";

const icons = [Braces, Globe, Shield, Wrench];
export default function Skills() {
  return <section className="page-section dark-section"><div className="wrap"><SectionHeading eyebrow="SKILLS / 02" title="My technical toolkit." text="A transparent snapshot of the foundations I'm developing. Skill labels describe learning areas, not professional certifications." /><div className="skills-grid">{skills.map((group, i) => { const Icon = icons[i]; return <article className="skill-card" key={group.group}><div className="skill-card-head"><Icon size={23} /><span>0{i + 1}</span></div><h2>{group.group}</h2><div className="tag-list">{group.items.map(item => <span className="tag" key={item}>{item}</span>)}</div></article>; })}</div><div className="note-box"><Shield size={20} /><p><b>Learning honestly matters.</b> I'll update this page as I gain hands-on experience and can demonstrate each skill through projects or lab notes.</p></div></div></section>;
}
