import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { projects } from "@/data/site";

export function generateStaticParams() { return projects.map((project) => ({ slug: project.slug })); }
export default async function ProjectDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();
  return <section className="page-section light-section"><div className="wrap detail-wrap"><Link href="/projects" className="back-link"><ArrowLeft size={16} /> All projects</Link><p className="eyebrow">PROJECT CASE STUDY / {project.status.toUpperCase()}</p><h1 className="detail-title">{project.name}<span className="accent">.</span></h1><p className="lead">{project.description}</p><div className="detail-art"><span>PROJECT OVERVIEW</span><div>{project.name}</div></div><div className="detail-body"><h2>Overview</h2><p className="body-copy">{project.details}</p><h2>Technology & topics</h2><div className="tag-list">{project.stack.map(item => <span className="tag" key={item}>{item}</span>)}</div><div className="note-box"><p><b>Before publishing:</b> Add your own screenshots, contribution details, repository and live demo if available. Remove any statement that does not accurately describe completed work.</p></div>{project.href && <a href={project.href} className="text-link" target="_blank" rel="noreferrer">Open project <ArrowUpRight size={16} /></a>}</div></div></section>;
}
