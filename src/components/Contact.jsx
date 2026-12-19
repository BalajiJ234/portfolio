import { Mail } from "lucide-react";
import { CONTACT_NOTE, SITE } from "../data/content";
import { GitHubIcon, Icon, LinkedInIcon, SectionLabel } from "./Icons";

function Contact() {
  // Joined at runtime when Contact renders, so the full address never
  // appears in the HTML source or the JS bundle
  const { user, domain } = SITE.emailParts;
  const email = [user, domain].join("@");

  return (
    <section id="contact" className="section" aria-labelledby="contact-title">
      <div className="container reveal">
        <SectionLabel icon={Mail}>contact</SectionLabel>
        <h2 id="contact-title" className="section-title">
          Get in touch
        </h2>
        <p className="contact-text">
          The quickest way to reach me is email or LinkedIn.
        </p>
        <div className="contact-links">
          <a href={`mailto:${email}`} className="btn btn-primary">
            <Icon as={Mail} />
            {email}
          </a>
          <a href={SITE.linkedin} className="btn" target="_blank" rel="noreferrer">
            <LinkedInIcon />
            LinkedIn
            <span className="sr-only">(opens in a new tab)</span>
          </a>
          <a href={SITE.github} className="btn" target="_blank" rel="noreferrer">
            <GitHubIcon />
            GitHub
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </div>
        <p className="contact-note muted">{CONTACT_NOTE}</p>
      </div>
    </section>
  );
}

export default Contact;
