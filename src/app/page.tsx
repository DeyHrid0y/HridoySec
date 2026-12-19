import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, ShieldCheck, Code2, Terminal, Github } from "lucide-react";
import ProfileVisual from "@/components/ProfileVisual";
import { site, projects, skills, labs } from "@/data/site";

export default function Home() {
  return (
    <>
      <section className="hero dark-section">
        <div className="hero-glow" />
        <div className="wrap hero-layout">
          <div className="hero-copy">
            <div className="availability"><span className="pulse" /> OPEN TO LEARNING & COLLABORATION</div>
            <p className="eyebrow">HELLO, WORLD — I'M</p>
            <h1>{site.name}<span className="accent">.</span></h1>
            <h2>Curious mind. <span>Security-first</span> thinking.</h2>
            <p className="hero-text">{site.intro}</p>
            <div className="hero-buttons">
              <Link href="/projects" className="button button-primary">Explore my work <ArrowUpRight size={17} /></Link>
              <Link href="/contact" className="button button-ghost">Let's connect</Link>
            </div>
            <div className="hero-meta"><span>CSE STUDENT</span><i /> <span>CYBERSECURITY BEGINNER</span><i /> <span>{site.location.toUpperCase()}</span></div>
          </div>
          <ProfileVisual />
        </div>
        <div className="wrap scroll-cue"><span>SCROLL TO EXPLORE</span><ArrowDown size={15} /></div>
      </section>

      <section className="section light-section">
        <div className="wrap intro-grid">
          <div><p className="eyebrow">01 / A LITTLE ABOUT ME</p><h2 className="display-title">Building a strong foundation for a <span className="accent">safer web.</span></h2></div>
          <div><p className="lead">I'm at the beginning of my cybersecurity journey, combining computer science fundamentals with practical web development.</p><p className="body-copy">I believe the best way to learn is to build, ask questions, test responsibly, and share useful notes. This portfolio is a record of that progress.</p><Link className="text-link" href="/about">More about me <ArrowUpRight size={16} /></Link></div>
        </div>
      </section>

      <section className="section dark-section">
        <div className="wrap">
          <div className="section-top"><div><p className="eyebrow">02 / WHAT I'M EXPLORING</p><h2 className="display-title">Skills in progress<span className="accent">.</span></h2></div><Link href="/skills" className="text-link">All skills <ArrowUpRight size={16} /></Link></div>
          <div className="skill-preview">
            {skills.slice(0, 3).map((group, i) => <article className="skill-tile" key={group.group}><span className="tile-number">0{i + 1}</span><h3>{group.group}</h3><div className="tag-list">{group.items.map(item => <span className="tag" key={item}>{item}</span>)}</div></article>)}
          </div>
        </div>
      </section>

      <section className="section light-section">
        <div className="wrap">
          <div className="section-top"><div><p className="eyebrow">03 / SELECTED WORK</p><h2 className="display-title">Things I've been <span className="accent">building.</span></h2></div><Link href="/projects" className="text-link">View all projects <ArrowUpRight size={16} /></Link></div>
          <div className="project-grid">
            {projects.slice(0, 2).map((project, i) => <Link href={`/projects/${project.slug}`} className="project-card" key={project.slug}><div className="project-art"><span>PROJECT / 0{i + 1}</span><Code2 size={38} /><span className="project-arrow"><ArrowUpRight /></span></div><div className="project-info"><p className="eyebrow">{project.type}</p><h3>{project.name}</h3><p>{project.description}</p><span className="card-link">Explore project <ArrowRight size={15} /></span></div></Link>)}
          </div>
        </div>
      </section>

      <section className="section dark-section">
        <div className="wrap lab-banner">
          <div className="lab-icon"><ShieldCheck size={30} /></div>
          <div><p className="eyebrow">04 / LEARN IN PUBLIC</p><h2 className="display-title">Curiosity becomes capability.</h2><p className="muted">A growing collection of security notes, safe experiments and lessons learned.</p></div>
          <Link href="/security-labs" className="button button-primary">Explore security labs <ArrowUpRight size={16} /></Link>
        </div>
        <div className="wrap mini-labs">{labs.slice(0, 3).map((lab, i) => <div className="mini-lab" key={lab.title}><span>0{i + 1}</span><div><b>{lab.title}</b><small>{lab.category}</small></div><Terminal size={17} /></div>)}</div>
      </section>

      <section className="section light-section closing-section"><div className="wrap closing"><p className="eyebrow">HAVE A PROJECT OR AN IDEA?</p><h2 className="display-title">Let's make the<br /><span className="accent">web better.</span></h2><Link href="/contact" className="button button-dark">Get in touch <ArrowUpRight size={17} /></Link><a className="github-note" href={site.github} target="_blank" rel="noreferrer"><Github size={16} /> Find me on GitHub</a></div></section>
    </>
  );
}
