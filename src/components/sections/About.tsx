import { Reveal } from "@/components/animations/Reveal";
import { AboutVisual } from "@/components/sections/AboutVisual";

export function About() {
  const principles = [
    ["Understand", "Start with the real problem and the people affected by it."],
    ["Build", "Turn ideas into focused, maintainable software."],
    ["Improve", "Learn from feedback and keep refining the experience."],
  ];

  return (
    <section className="section" id="about">
      <div className="container about-grid">
        <div className="about-intro">
          <Reveal>
            <span className="eyebrow">01 / About</span>
            <h2 className="section-heading">Engineering ideas into real products.</h2>
          </Reveal>
          <AboutVisual />
        </div>
        <Reveal className="about-content" delay={0.08}>
          <p className="body-copy">
            I’m interested in full-stack development that turns a useful idea into a reliable, scalable experience. My approach combines careful problem-solving, clean implementation and attention to how people actually use a product.
          </p>
          <p className="body-copy">
            I learn continuously, work iteratively and care about the details between initial concept and a polished, maintainable release.
          </p>
          <div className="principles">
            {principles.map(([title, description], index) => (
              <Reveal key={title} delay={index * 0.08}>
                <div className="principle">
                  <strong>{title}</strong>
                  <span>{description}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
