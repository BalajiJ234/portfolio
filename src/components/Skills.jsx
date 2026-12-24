import {
  Activity,
  Award,
  BadgeCheck,
  Container,
  Database,
  ExternalLink,
  Siren,
  Trophy,
  Wrench,
} from "lucide-react";
import { AWARDS, CERTIFICATIONS, SKILLS, SKILLS_NOTE } from "../data/content";
import { Icon, SectionLabel } from "./Icons";

const SKILL_ICONS = { Siren, Activity, Database, Container };

// level label → coloured dot: daily (green), hands-on (cyan), learning (amber)
function toneFor(level) {
  if (level.startsWith("daily")) return "tone-daily";
  if (level.startsWith("hands-on")) return "tone-hands-on";
  return "tone-learning";
}

// "GitHub Actions (learning)" → "GitHub Actions" + muted "(learning)"
function SkillTag({ tag }) {
  const match = tag.match(/^(.*\S)\s+(\(learning\))$/);
  if (!match) return tag;
  return (
    <>
      {match[1]} <span className="tag-note">{match[2]}</span>
    </>
  );
}

function Skills() {
  return (
    <section id="skills" className="section" aria-labelledby="skills-title">
      <div className="container">
        <SectionLabel icon={Wrench} className="reveal">
          skills
        </SectionLabel>
        <h2 id="skills-title" className="section-title reveal">
          Skills
        </h2>

        <div className="skills-grid">
          {SKILLS.map((skill) => (
            <article key={skill.title} className="card skill glow-card reveal">
              <p className={`meta skill-level ${toneFor(skill.level)}`}>{skill.level}</p>
              <h3 className="skill-title">
                <Icon as={SKILL_ICONS[skill.icon]} size={20} />
                {skill.title}
              </h3>
              <p className="skill-proof">{skill.proof}</p>
              <ul className="tags" aria-label={`${skill.title} tools`}>
                {skill.tags.map((tag) => (
                  <li key={tag} className="tag tag-plain">
                    <SkillTag tag={tag} />
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="card skills-note reveal">
          <p className="meta skills-note-label">{SKILLS_NOTE.label}</p>
          <ul className="tags" aria-label={SKILLS_NOTE.label}>
            {SKILLS_NOTE.tools.map((tool) => (
              <li key={tool} className="tag tag-plain">
                {tool}
              </li>
            ))}
          </ul>
        </div>

        <div className="certs reveal">
          <SectionLabel icon={Award}>certifications</SectionLabel>
          <h3 className="sr-only">Certifications</h3>
          <ul className="cert-list">
            {CERTIFICATIONS.map((cert) => (
              <li key={cert.name} className="cert glow-card">
                <Icon as={BadgeCheck} className="cert-icon" />
                <span className="cert-name">
                  {cert.name}
                  {cert.credentialUrl && (
                    <a
                      href={cert.credentialUrl}
                      className="cert-verify"
                      target="_blank"
                      rel="noreferrer"
                    >
                      Verify
                      <Icon as={ExternalLink} size={14} />
                      <span className="sr-only">
                        {cert.name} credential (opens in a new tab)
                      </span>
                    </a>
                  )}
                </span>
                <span className="meta">{cert.year}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="certs reveal">
          <SectionLabel icon={Trophy}>awards</SectionLabel>
          <h3 className="sr-only">Awards</h3>
          <ul className="cert-list">
            {AWARDS.map((award) => (
              <li key={award.name} className="cert glow-card">
                <Icon as={Trophy} className="cert-icon" />
                <span className="cert-name">{award.name}</span>
                <span className="meta">{award.year}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default Skills;
