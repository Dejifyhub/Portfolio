"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { ScrollProgress } from "./ScrollProgress";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <ScrollProgress />
      <div className="container nav-inner">
        <a className="brand" href="#top" aria-label="Ayo home">A</a>
        <button className="menu-button" type="button" aria-expanded={open} aria-controls="nav-links" onClick={() => setOpen((value) => !value)}>
          {open ? <X size={22} /> : <Menu size={22} />}
          <span className="sr-only">Toggle navigation</span>
        </button>
        <nav id="nav-links" className={`nav-links ${open ? "open" : ""}`} aria-label="Primary navigation">
          <a href="#about" onClick={() => setOpen(false)}>About</a>
          <a href="#work" onClick={() => setOpen(false)}>Work</a>
          <a className="nav-cta" href="#contact" onClick={() => setOpen(false)}>Contact</a>
        </nav>
      </div>
    </header>
  );
}
