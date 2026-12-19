import { ArrowUpRight, FileBarChart, FolderGit2, Timer } from "lucide-react";
import { PROJECTS } from "../data/content";
import { Icon, SectionLabel } from "./Icons";

const RESULT_ICONS = { Timer, FileBarChart };

// Optional outcome line under the title; renders nothing when empty
function ProjectResult({ result }) {
  if (!result?.text) return null;
  const ResultIcon = RESULT_ICONS[result.icon];
  return (
    <p className="project-result">
      {ResultIcon && <Icon as={ResultIcon} size={16} />}
      {result.text}
    </p>
  );
}

// Optional short bullets; renders nothing when empty
function ProjectHighlights({ items }) {
  if (!items?.length) return null;
  return (
    <ul className="project-highlights">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

function Projects() {
  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <div className="container">
        <SectionLabel icon={FolderGit2} className="reveal">
          projects
        </SectionLabel>
        <h2 id="projects-title" className="section-title reveal">
          Projects
        </h2>

        <div className="project-grid">
          {PROJECTS.map((project) => (
            <article key={project.title} className="card project glow-card reveal">
              <p className="meta">{project.label}</p>
              <h3>{project.title}</h3>
              <ProjectResult result={project.result} />
              <p className="project-desc">{project.summary}</p>
              <ProjectHighlights items={project.highlights} />
              <ul className="tags" aria-label="Tech stack">
                {project.tags.map((tag) => (
                  <li key={tag} className="tag">
                    {tag}
                  </li>
                ))}
              </ul>
              {project.link && (
                <a
                  href={project.link}
                  className="project-link"
                  target="_blank"
                  rel="noreferrer"
                >
                  View project
                  <Icon as={ArrowUpRight} size={16} />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
