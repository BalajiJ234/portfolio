import { useState } from "react";
import { Briefcase, CalendarDays, ChevronDown, MapPin } from "lucide-react";
import { EXPERIENCE } from "../data/content";
import { Icon, SectionLabel } from "./Icons";

function Points({ points }) {
  return (
    <ul className="job-points">
      {points.map((point) => (
        <li key={point}>{point}</li>
      ))}
    </ul>
  );
}

// Dates and (optional) location, each with its icon
function When({ dates, location }) {
  return (
    <span className="meta when">
      <span className="meta-item">
        <Icon as={CalendarDays} size={14} />
        {dates}
      </span>
      {location && (
        <span className="meta-item">
          <Icon as={MapPin} size={14} />
          {location}
        </span>
      )}
    </span>
  );
}

// One company with several roles: each role is an accordion row
function RoleProgression({ company, roles }) {
  const [open, setOpen] = useState(() =>
    roles.map((role) => Boolean(role.current)),
  );
  // rows playing their close animation (aria-expanded flips immediately)
  const [closing, setClosing] = useState(() => roles.map(() => false));

  const setAt = (setter, index, value) =>
    setter((prev) => prev.map((v, i) => (i === index ? value : v)));

  function toggle(index) {
    if (!open[index]) {
      setAt(setClosing, index, false);
      setAt(setOpen, index, true);
      return;
    }
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setAt(setOpen, index, false);
    } else {
      setAt(setClosing, index, true); // panel hides on animation end
    }
  }

  function onPanelAnimationEnd(index) {
    if (closing[index]) {
      setAt(setClosing, index, false);
      setAt(setOpen, index, false);
    }
  }

  const slug = company.toLowerCase().replace(/[^a-z0-9]+/g, "-");

  return (
    <ol className="roles">
      {roles.map((role, i) => {
        const panelId = `${slug}-role-${i}`;
        return (
          <li key={role.title} className={`role${role.current ? " is-current" : ""}`}>
            <h4>
              <button
                type="button"
                className="role-toggle"
                aria-expanded={open[i] && !closing[i]}
                aria-controls={panelId}
                onClick={() => toggle(i)}
              >
                <span className="role-text">
                  <span className="role-title">{role.title}</span>
                  <When dates={role.dates} location={role.location} />
                </span>
                <Icon as={ChevronDown} className="chevron" />
              </button>
            </h4>
            <div
              id={panelId}
              className={`role-panel${closing[i] ? " is-closing" : ""}`}
              hidden={!open[i]}
              onAnimationEnd={() => onPanelAnimationEnd(i)}
            >
              <Points points={role.points} />
            </div>
          </li>
        );
      })}
    </ol>
  );
}

function Experience() {
  return (
    <section id="experience" className="section" aria-labelledby="experience-title">
      <div className="container">
        <SectionLabel icon={Briefcase} className="reveal">
          experience
        </SectionLabel>
        <h2 id="experience-title" className="section-title reveal">
          Experience
        </h2>

        {/* One company: plain card, no timeline dot or connector line */}
        <ol className={`timeline${EXPERIENCE.length === 1 ? " timeline--single" : ""}`}>
          {EXPERIENCE.map((job) => (
            <li key={job.company} className="timeline-item reveal">
              <article className="card job">
                <div className="job-head">
                  <h3>
                    {job.company}
                    {job.role && <span className="job-role"> — {job.role}</span>}
                  </h3>
                  <When dates={job.dates} location={job.location} />
                </div>
                {job.summary && <p className="meta job-summary">{job.summary}</p>}
                <p className="job-client">{job.client}</p>

                {job.roles ? (
                  <RoleProgression company={job.company} roles={job.roles} />
                ) : (
                  <Points points={job.points} />
                )}
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default Experience;
