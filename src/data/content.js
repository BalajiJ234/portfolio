// All site text lives here. Edit content in this file, not in the components.

export const SITE = {
  name: "Balaji Janarthanan",
  logo: { main: "balaji-dev", accent: ".in" },
  title:
    "Application Support Engineer | Production Support L2/L3 | Monitoring & Automation",
  lede: "I keep production systems stable, find root causes fast, and automate the manual work. Now growing into DevOps and SRE.",
  location: "Abu Dhabi, UAE",
  // Email is stored in two parts and joined at runtime (Contact.jsx) to reduce scraping.
  emailParts: { user: "balajijanarthanan1997", domain: "gmail.com" },
  linkedin: "https://www.linkedin.com/in/balaji-janarthanan",
  // GitHub profile (owner of the portfolio repo), shown in Hero and Contact
  github: "https://github.com/BalajiJ234",
  // Portfolio source and deploy workflow, linked under the pipeline diagram
  repo: "https://github.com/BalajiJ234/portfolio",
  // Hero photo: 600x600 WebP cut-out with a transparent background; the circle
  // colour behind it comes from --avatar-bg-from/--avatar-bg-to (index.css).
  // index.html preloads the same path, so keep both in step if renamed.
  photo: "/images/profile_cutout.webp",
  // Public UptimeRobot status page (plain link only: no API calls, no keys)
  status: "https://stats.uptimerobot.com/eYbQV7BJTL",
  // File lives in public/resume.pdf (not imported, so the build passes without it)
  resume: {
    href: "/resume.pdf",
    downloadName: "Balaji_Janarthanan_Resume.pdf",
  },
};

export const HERO = {
  badge: "Application Support · Abu Dhabi, UAE",
  // icon names map to lucide-react icons in Hero.jsx
  chips: [
    { icon: "Activity", text: "5+ yrs production support" },
    { icon: "SearchCode", text: "Root cause analysis" },
    { icon: "Bot", text: "Cut onboarding time ~70%" },
  ],
  // Decorative terminal card (desktop/tablet only). Facts only, no fake commands.
  terminal: {
    title: "balaji@abu-dhabi: ~",
    lines: [
      ["role", "Application Support L2.5"],
      ["experience", "5+ years"],
      ["platform", "government digital services"],
      ["monitoring", "Dynatrace · Kibana · Grafana"],
      ["data", "SQL · PL/SQL · Python"],
      ["tooling", "Docker Compose · Git"],
      ["learning", "CI/CD · Kubernetes"],
    ],
  },
};

export const CONTACT_NOTE =
  "I reply fastest on LinkedIn.";

// Feature flags
// showPipeline: set to true to show the "How this site is built" section
// and its nav link again (all pipeline code is kept).
export const FEATURES = {
  showPipeline: true,
};

export const NAV_LINKS = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "pipeline", label: "Pipeline" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
].filter((link) => link.id !== "pipeline" || FEATURES.showPipeline);

export const ABOUT =
  "Application Support Engineer with 5+ years at Capgemini, currently providing L2.5 production support for TAMM, Abu Dhabi's government services platform. I resolve incidents end to end: root cause analysis with Kibana and Dynatrace, data fixes with SQL/PL-SQL, and coordination with development, API integration and network teams through change requests. I also build tools for my team: one cut service onboarding from about an hour to about 15 minutes, and another does incident impact analysis on log data. Now growing into DevOps/SRE: CI/CD, containers, monitoring and cloud.";

export const EXPERIENCE = [
  {
    company: "Capgemini",
    dates: "Apr 2021 – Present",
    client: "Client: TAMM, Department of Government Enablement (DGE), Abu Dhabi",
    summary: "4 roles · promoted 3 times",
    // Newest first. The role with current: true is expanded by default.
    roles: [
      {
        title: "Consultant, Application L2.5 Support",
        dates: "Apr 2025 – Present",
        location: "Abu Dhabi, UAE",
        current: true,
        points: [
          "Provide L2.5 application support for TAMM services, resolving incidents and keeping the platform stable.",
          "Root cause analysis using Kibana, Dynatrace and code-level debugging; impact analysis on Dynatrace alerts.",
          "Work with development, API integration and network teams to resolve integration issues.",
          "Resolve data issue tickets with SQL and PL/SQL.",
          "Guide and support the team onboarding new government services on Stage and Production; coordinate change tasks under change requests.",
          "Built and rolled out a Service Onboarding Automation tool that cut onboarding from 45–60 minutes to about 15 minutes per service; trained the team to use it.",
          "Built an Incident Impact Analysis Tool (Python, FastAPI, DuckDB, Grafana) to find outages and hidden failures in large volumes of log data and to prepare post-incident impact reports.",
        ],
      },
      {
        title: "Associate Consultant",
        dates: "Jan 2024 – Mar 2025",
        location: "Bengaluru, India",
        points: [
          "Provided L2.5 application support: incident resolution, root cause analysis with Kibana and Dynatrace, and SQL data fixes.",
          "Handled onboarding of new government services on Stage and Production under change requests.",
          "Shared knowledge with the wider support team through knowledge transfer sessions.",
        ],
      },
      {
        title: "Senior Software Engineer",
        dates: "Jan 2023 – Dec 2023",
        location: "Chennai, India",
        points: [
          "Handled incident triage and log analysis with Kibana for TAMM services.",
          "Resolved data issues with SQL and supported front-end fixes in React.js.",
        ],
      },
      {
        title: "Software Engineer",
        dates: "Apr 2021 – Dec 2022",
        location: "Chennai, India",
        points: [
          "Joined the TAMM support team handling L1/L2 incidents and log analysis.",
          "Worked on front-end tasks with React.js, HTML and CSS.",
          "Recognised as 'Top Performer' (2021) and received the 'Project Star' award (ADDA, Q4 2022).",
        ],
      },
    ],
  },
];

export const PROJECTS = [
  // result: optional { icon, text } line under the title (icon = lucide name
  // mapped in Projects.jsx). highlights: optional list of short bullets.
  // Leave either out (or empty) to render nothing.
  {
    title: "Service Onboarding Automation",
    label: "work project",
    result: { icon: "Timer", text: "45–60 min → ~15 min per service" },
    summary:
      "Onboarding a new service meant writing SQL by hand from an Excel kit: 45 to 60 minutes per service, and up to 1.5 hours for complex ones. I built a tool that does it in about 15 minutes.",
    highlights: [
      "Reads the approved onboarding kit (Excel) and validates it.",
      "Writes to Stage through approved requests.",
      "Generates Production SQL with rollback scripts for the DB team to run under a change request.",
      "Used by the L2 onboarding team for every request.",
    ],
    tags: ["React", "TypeScript", "Node.js", "Express", "PostgreSQL", "Docker"],
  },
  {
    title: "Incident Impact Analysis Tool",
    label: "work project",
    result: { icon: "FileBarChart", text: "Post-incident impact reports" },
    summary:
      "A local web app for incident impact analysis on log data. I use it to prepare post-incident impact reports for the team.",
    highlights: [
      "Stays fast and light on memory by processing large volumes of data in chunks.",
      "Detects outages and hidden failures (HTTP 200 with an error), and compares them with a normal period.",
      "Produces Excel reports and Grafana dashboards generated from code.",
      "Packaged with Docker Compose: backend, frontend and Grafana.",
    ],
    tags: [
      "Python",
      "FastAPI",
      "DuckDB",
      "Parquet",
      "React",
      "TypeScript",
      "Grafana",
      "Docker Compose",
    ],
  },
  // Template for a future third project. Uncomment and fill in to show it.
  // link: optional URL; a "View project" link renders only when it is set.
  // {
  //   title: "Service Status Monitor",
  //   label: "personal project · public",
  //   result: { icon: "Timer", text: "" },
  //   summary: "",
  //   highlights: [],
  //   tags: [],
  //   link: "",
  // },
];

// Shown only when FEATURES.showPipeline is true.
// done: false → step renders dimmed, dashed, with a "planned" tag.
export const PIPELINE = [
  { icon: "GitBranch", label: "01 · code", title: "Code", detail: "GitHub", done: true },
  { icon: "PlayCircle", label: "02 · ci", title: "CI", detail: "GitHub Actions: lint, build", done: true },
  { icon: "Container", label: "03 · build", title: "Docker image", detail: "Containerised build", done: false },
  { icon: "Rocket", label: "04 · deploy", title: "Deploy", detail: "GitHub Pages, served through Cloudflare", done: true },
  { icon: "HeartPulse", label: "05 · monitor", title: "Monitor", detail: "UptimeRobot: checks every 5 minutes, email alerts", done: true },
];

export const SKILLS = [
  {
    icon: "Siren",
    level: "daily · 5+ yrs",
    title: "Incident Response & RCA",
    proof:
      "Resolve L2/L3 production incidents end to end and find root causes across app, API and data layers.",
    tags: [
      "ITIL practices (Incident / Problem / Change)",
      "ServiceNow",
      "Root Cause Analysis",
      "Release Support",
    ],
  },
  {
    icon: "Activity",
    level: "daily · 5+ yrs",
    title: "Monitoring & Observability",
    proof:
      "Investigate production alerts and logs to find impact and cause before users escalate.",
    tags: ["Dynatrace", "Kibana (ELK)", "Grafana", "REST API troubleshooting"],
  },
  {
    icon: "Database",
    level: "hands-on",
    title: "Data & Automation",
    proof:
      "Fix production data issues with SQL and build tools that analyse logs and remove manual work.",
    tags: [
      "SQL",
      "PL/SQL",
      "PostgreSQL",
      "SQL Server",
      "DuckDB",
      "Python",
      "FastAPI",
      "React",
      "TypeScript",
      "Node.js / Express",
    ],
  },
  {
    icon: "Container",
    level: "hands-on · still learning",
    title: "DevOps & Cloud",
    proof:
      "Package my tools with Docker Compose. Now learning CI/CD pipelines and Kubernetes.",
    // A tag ending in "(learning)" renders that part in muted text (Skills.jsx)
    tags: [
      "Linux",
      "Git",
      "Docker",
      "Docker Compose",
      "GitHub Actions (learning)",
      "Azure (AZ-900, AI-900)",
    ],
  },
];

export const SKILLS_NOTE =
  "Also use AI-assisted engineering tools daily: Claude Code, Microsoft Copilot.";

// credentialUrl: paste the verification link; the "Verify" link stays hidden while empty.
export const CERTIFICATIONS = [
  { name: "Microsoft Certified: Azure AI Fundamentals (AI-900)", year: "2025", credentialUrl: "" },
  { name: "Microsoft Certified: Azure Fundamentals (AZ-900)", year: "2023", credentialUrl: "" },
  { name: "Capgemini L1 Industry Certification – Global Public Sector", year: "2026", credentialUrl: "" },
  { name: "Capgemini OCEAN Certified L1 – Front End (ReactJS)", year: "2024", credentialUrl: "" },
  { name: "Agile Software Development (Coursera)", year: "2021", credentialUrl: "" },
];

export const AWARDS = [
  { name: "'Project Star' award – ADDA, Capgemini", year: "Q4 2022" },
  { name: "'Top Performer' of the year, Capgemini", year: "2021" },
];
