import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";
import { projects } from "@/data/site";
import { ArrowUpRight, FolderGit2 } from "lucide-react";

export default function Projects() {
  return <section className="page-section light-section"><div className="wrap"><SectionHeading eyebrow="PROJECTS / 03" title="Selected work." text="A growing collection of software, web and learning projects. Open a project to see its purpose and implementation notes." /><div className="project-grid project-grid-page">{projects.map((project, i) => <Link href={`/projects/${project.slug}`} className="project-card" key={project.slug}><div className="project-art"><span>CASE STUDY / 0{i + 1}</span><FolderGit2 size={40} /><span className="project-arrow"><ArrowUpRight /></span></div><div className="project-info"><p className="eyebrow">{project.type} · {project.status}</p><h3>{project.name}</h3><p>{project.description}</p><div className="tag-list">{project.stack.map(s => <span className="tag" key={s}>{s}</span>)}</div><span className="card-link">View details <ArrowUpRight size={15} /></span></div></Link>)}</div><p className="disclaimer">Some entries are starter examples or planned work. Replace them with verified project details before sharing this portfolio publicly.</p></div></section>;
}
