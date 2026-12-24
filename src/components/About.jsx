import { User } from "lucide-react";
import { ABOUT } from "../data/content";
import { SectionLabel } from "./Icons";

function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="container reveal">
        <SectionLabel icon={User}>about</SectionLabel>
        <h2 id="about-title" className="section-title">
          About me
        </h2>
        {ABOUT.map((paragraph) => (
          <p key={paragraph} className="about-text">
            {paragraph}
          </p>
        ))}
      </div>
    </section>
  );
}

export default About;
