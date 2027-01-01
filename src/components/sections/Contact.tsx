import { Reveal } from "@/components/animations/Reveal";
import { MagneticLink } from "@/components/animations/MagneticLink";
import { ArrowUpRight, Mail } from "lucide-react";

export function Contact() {
  return (
    <section className="section contact" id="contact">
      <div className="container">
        <Reveal>
          <div className="contact-panel">
            <div>
              <span className="eyebrow">04 / Contact</span>
              <h2 className="section-heading">Let&apos;s make it happen.</h2>
              <MagneticLink className="primary-button" href="mailto:hello@example.com" strength={12}>
                Start a conversation <ArrowUpRight size={17} />
              </MagneticLink>
            </div>
            <div className="contact-links">
              <a className="contact-link" href="mailto:hello@example.com"><Mail size={16} /> Email</a>
              <a className="contact-link" href="https://github.com/" target="_blank" rel="noreferrer">GitHub</a>
              <a className="contact-link" href="https://www.linkedin.com/" target="_blank" rel="noreferrer">LinkedIn</a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
