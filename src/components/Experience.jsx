const JOBS = [
  {
    company: "Capgemini",
    role: "Consultant, Application L2.5 Support",
    dates: "Apr 2021 – Present",
    location: "Abu Dhabi, UAE",
    client: "Client: TAMM, Department of Government Enablement (DGE), Abu Dhabi",
    points: [
      "Provide L2.5 application support for TAMM services, resolving incidents and keeping the platform stable.",
      "Root cause analysis using Kibana, Dynatrace and code-level debugging; impact analysis on Dynatrace alerts.",
      "Work with development, API integration and network teams to resolve integration issues.",
      "Resolve data issue tickets with SQL and PL/SQL.",
      "Guide and support the team onboarding new government services on Stage and Production; coordinate change tasks under change requests.",
      "Built and rolled out a Service Onboarding Automation tool and trained the team to use it.",
    ],
  },
  {
    company: "Round's Edge Technologies",
    role: "Front End Developer",
    dates: "Sep 2020 – Feb 2021",
    location: "Coimbatore, India",
    client: "Client: Edenred (UAE)",
    points: [
      "Built front-end screens for a payroll management system using ReactJS, SASS, HTML5 and CSS3.",
    ],
  },
];

function Experience() {
  return (
    <section id="experience" className="section" aria-labelledby="experience-title">
      <div className="container">
        <p className="section-label reveal">// experience</p>
        <h2 id="experience-title" className="section-title reveal">
          Experience
        </h2>

        <ol className="timeline">
          {JOBS.map((job) => (
            <li key={job.company} className="timeline-item reveal">
              <article className="card">
                <div className="job-head">
                  <h3>
                    {job.company} <span className="job-role">— {job.role}</span>
                  </h3>
                  <p className="meta">
                    {job.dates} · {job.location}
                  </p>
                </div>
                <p className="job-client">{job.client}</p>
                <ul className="job-points">
                  {job.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default Experience;
