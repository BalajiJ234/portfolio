const GROUPS = [
  {
    title: "Support & Operations",
    items: [
      "Incident / Problem / Change Management (ITIL)",
      "Root Cause Analysis",
      "ServiceNow",
      "Release Support",
    ],
  },
  { title: "Monitoring & Logs", items: ["Dynatrace", "Kibana (ELK)"] },
  { title: "Data", items: ["SQL", "PL/SQL", "SQL Server", "PostgreSQL", "MongoDB"] },
  {
    title: "DevOps & Cloud",
    items: ["Git", "Docker", "GitHub Actions", "Linux", "AWS EC2", "Azure"],
  },
  {
    title: "Development",
    items: [
      "React",
      "TypeScript",
      "JavaScript",
      "Node.js / Express",
      "Microservices",
      "Microfrontends",
    ],
  },
  {
    title: "Integration & Workflow",
    items: ["Camunda BPM", "API gateway integrations"],
  },
  { title: "AI-assisted Engineering", items: ["Claude Code", "Microsoft Copilot"] },
];

const CERTS = [
  { name: "Microsoft Certified: Azure AI Fundamentals (AI-900)", year: "2025" },
  { name: "Microsoft Certified: Azure Fundamentals (AZ-900)", year: "2023" },
  { name: "Capgemini L1 Industry Certification – Global Public Sector", year: "2026" },
  { name: "Capgemini OCEAN Certified L1 – Front End (ReactJS)", year: "2024" },
  { name: "Agile Software Development (Coursera)", year: "2021" },
  { name: "'Project Star' award, Capgemini", year: "Q4 2022" },
  { name: "'Top Performer' of the year, Capgemini", year: "2021" },
];

function Skills() {
  return (
    <section id="skills" className="section" aria-labelledby="skills-title">
      <div className="container">
        <p className="section-label reveal">// skills</p>
        <h2 id="skills-title" className="section-title reveal">
          Skills
        </h2>

        <div className="grid">
          {GROUPS.map((group) => (
            <div key={group.title} className="card skill-group reveal">
              <h3>{group.title}</h3>
              <ul className="tags">
                {group.items.map((item) => (
                  <li key={item} className="tag tag-plain">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="certs reveal">
          <h3>Certifications &amp; awards</h3>
          <ul className="cert-list">
            {CERTS.map((cert) => (
              <li key={cert.name}>
                <span>{cert.name}</span>
                <span className="meta">{cert.year}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default Skills;
