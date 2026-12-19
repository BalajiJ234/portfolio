import { ArrowIcon } from "./Icons";

const PROJECTS = [
  {
    title: "Service Onboarding Automation",
    meta: "work project · private",
    description:
      "Full-stack tool that turns approved service onboarding kits (Excel) into validated database changes. Writes to Stage through approved requests and generates Production SQL with rollback scripts for the DB team to run under a change request. Rolled out to the team.",
    tags: ["React", "TypeScript", "Node.js", "Express", "PostgreSQL", "Docker"],
  },
  {
    title: "Logs & Analytics Tool",
    meta: "personal project · private repo",
    description:
      "A logs viewer and log analytics tool, with one log ingest process feeding both views.",
    tags: ["React", "Node.js"],
  },
  {
    title: "This Portfolio",
    meta: "public · CI/CD in progress",
    description:
      "Built and deployed with a CI/CD pipeline: containerised with Docker, built and deployed automatically by GitHub Actions, with uptime monitoring.",
    tags: ["React", "Vite", "Docker", "GitHub Actions", "Hostinger"],
    link: {
      href: "https://github.com/BalajiJ234/portfolio",
      label: "View on GitHub",
    },
  },
];

function Projects() {
  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <div className="container">
        <p className="section-label reveal">// projects</p>
        <h2 id="projects-title" className="section-title reveal">
          Projects
        </h2>

        <div className="grid">
          {PROJECTS.map((project) => (
            <article key={project.title} className="card project reveal">
              <p className="meta">{project.meta}</p>
              <h3>{project.title}</h3>
              <p className="project-desc">{project.description}</p>
              <ul className="tags" aria-label="Tech stack">
                {project.tags.map((tag) => (
                  <li key={tag} className="tag">
                    {tag}
                  </li>
                ))}
              </ul>
              {project.link && (
                <a
                  href={project.link.href}
                  className="project-link"
                  target="_blank"
                  rel="noreferrer"
                >
                  {project.link.label}
                  <ArrowIcon />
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
