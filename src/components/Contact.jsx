import { LinkedInIcon, MailIcon } from "./Icons";

const EMAIL = "balajijanarthanan1997@gmail.com";
const LINKEDIN = "https://www.linkedin.com/in/balaji-janarthanan";

function Contact() {
  return (
    <section id="contact" className="section" aria-labelledby="contact-title">
      <div className="container reveal">
        <p className="section-label">// contact</p>
        <h2 id="contact-title" className="section-title">
          Get in touch
        </h2>
        <p className="contact-text">
          The quickest way to reach me is email or LinkedIn.
        </p>
        <div className="contact-links">
          <a href={`mailto:${EMAIL}`} className="btn btn-primary">
            <MailIcon />
            {EMAIL}
          </a>
          <a href={LINKEDIN} className="btn" target="_blank" rel="noreferrer">
            <LinkedInIcon />
            LinkedIn
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </div>
      </div>
    </section>
  );
}

export default Contact;
