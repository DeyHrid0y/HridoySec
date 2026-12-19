"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useState } from "react";
import { useTheme } from "./ThemeProvider";

const links = [
  ["/", "Home"], ["/about", "About"], ["/skills", "Skills"],
  ["/projects", "Projects"], ["/security-labs", "Security Labs"],
  ["/certifications", "Credentials"], ["/contact", "Contact"],
];

export default function Navbar() {
  const path = usePathname();
  const { theme, toggle } = useTheme();
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <nav className="nav wrap" aria-label="Main navigation">
        <Link href="/" className="brand" onClick={() => setOpen(false)}>
          <span className="brand-mark">HD<span>.</span></span>
          <span className="brand-caption">PERSONAL PORTFOLIO</span>
        </Link>
        <div className={`nav-links ${open ? "is-open" : ""}`}>
          {links.map(([href, label]) => (
            <Link key={href} href={href} onClick={() => setOpen(false)} className={path === href || (href !== "/" && path.startsWith(href)) ? "active" : ""}>
              {label}
            </Link>
          ))}
        </div>
        <div className="nav-actions">
          <button className="icon-button" onClick={toggle} aria-label="Toggle color theme">
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button className="icon-button menu-button" onClick={() => setOpen(!open)} aria-label="Toggle navigation">
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>
    </header>
  );
}
