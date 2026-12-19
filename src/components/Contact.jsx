const EMAIL = "balajijanarthanan1997@gmail.com";
const LINKEDIN = "https://www.linkedin.com/in/balaji-janarthanan";

function Contact() {
  return (
    <section id="contact">
      <h2>Contact</h2>
      <ul>
        <li>
          Email: <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
        </li>
        <li>
          LinkedIn:{" "}
          <a href={LINKEDIN} target="_blank" rel="noreferrer">
            linkedin.com/in/balaji-janarthanan
          </a>
        </li>
      </ul>
    </section>
  );
}

export default Contact;
