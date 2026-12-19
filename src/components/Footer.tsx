import Link from "next/link";
import { Github, Linkedin, Mail, ArrowUpRight } from "lucide-react";
import { site } from "@/data/site";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-inner">
        <div>
          <Link href="/" className="brand-mark">HD<span>.</span></Link>
          <p className="muted small">Learning, building, and documenting the journey.</p>
        </div>
        <div className="socials">
          <a href={site.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={18} /></a>
          <a href={site.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={18} /></a>
          <a href={`mailto:${site.email}`} aria-label="Email"><Mail size={18} /></a>
        </div>
        <p className="muted small">© {new Date().getFullYear()} Hridoy Dey. Built with curiosity.</p>
        <Link href="/contact" className="footer-link">Get in touch <ArrowUpRight size={15} /></Link>
      </div>
    </footer>
  );
}
