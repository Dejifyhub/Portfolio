import { Reveal } from "@/components/animations/Reveal";

export function Footer() {
  return (
    <footer className="footer">
      <Reveal>
        <div className="container footer-inner">
          <span>© 2026 Ayo. All rights reserved.</span>
          <span>Designed and engineered with intention.</span>
          <a href="#top" aria-label="Back to top">Back to top ↑</a>
        </div>
      </Reveal>
    </footer>
  );
}
