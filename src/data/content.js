// All site text lives here. Edit content in this file, not in the components.

export const SITE = {
  name: "Balaji Janarthanan",
  logo: { main: "balaji-dev", accent: ".in" },
  title: "Software Engineer | Production Support L2/L3 | Backend Development",
  lede: "I built two internal tools that reduce manual effort, so my team can focus on real issues and real support. Now growing into DevOps and SRE.",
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
  badge: "Software Engineer · Abu Dhabi, UAE",
  // back of the hero photo (shown on hover)
  initials: "BJ",
  // icon names map to lucide-react icons in Hero.jsx
  chips: [
    { icon: "Wrench", text: "Built 2 internal tools" },
    { icon: "Bot", text: "Cut onboarding time ~70%" },
    { icon: "Activity", text: "5.5+ yrs production support" },
  ],
  // Decorative terminal card (desktop/tablet only). Facts only, no fake commands.
  terminal: {
    title: "balaji@abu-dhabi: ~",
    lines: [
      ["role", "Software Engineer · L2.5 support"],
      ["experience", "5.5+ years"],
      ["platform", "TAMM · Abu Dhabi Government"],
      ["monitoring", "Dynatrace · Kibana · Grafana"],
      ["data", "SQL · PL/SQL · Python"],
      ["tooling", "Docker · GitHub Actions · Git"],
      ["learning", "Kubernetes"],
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

// One string per paragraph (About.jsx renders each as its own <p>)
export const ABOUT = [
  "Software Engineer with 5.5+ years at Capgemini, working on TAMM, the Abu Dhabi Government's digital services platform (Department of Government Enablement), currently onsite in Abu Dhabi.",
  "I build tools that remove manual work. I designed, built and rolled out two internal full-stack tools for my team; one cut service onboarding from 45–60 minutes to about 15 minutes per service.",
  "I also handle L2.5 production and application support: incidents, root cause analysis and impact analysis across integrated government services. Production changes go through change requests. Now growing into DevOps/SRE with hands-on Docker, CI/CD and cloud practice.",
];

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
          "Designed, built and rolled out a Service Onboarding Automation tool (React, TypeScript, Node.js, PostgreSQL, Docker) that validates onboarding kits and generates the SQL with rollback scripts, cutting the effort from 45–60 minutes to about 15 minutes per service. Trained the team to use it.",
          "Built an Incident Impact Analysis tool (Python, FastAPI, DuckDB, React, Grafana, Docker Compose) that detects outages and hidden failures in log data and produces post-incident impact reports.",
          "Handle L2.5 production and application support for TAMM services: resolve incidents and keep the platform stable.",
          "Perform root cause analysis using Kibana, Dynatrace and code-level debugging; run impact analysis on Dynatrace alerts.",
          "Work with the development, API integration and network teams to resolve integration issues.",
          "Resolve data issues with SQL and PL/SQL, including update queries for large datasets.",
          "Guide the team onboarding new government services on Stage and Production; coordinate change tasks under change requests.",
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
          "Joined the TAMM L2.5 support team, handling incidents and log analysis.",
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
      "I designed, built and rolled out a tool that validates onboarding kits and generates the SQL with rollback scripts, cutting the effort from 45–60 minutes to about 15 minutes per service.",
    highlights: [
      "Reads the approved onboarding kit (Excel) and validates it.",
      "An engineer reviews the kit and the generated queries, then runs them on Stage through the tool.",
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
      "A tool that detects outages and hidden failures in log data and produces post-incident impact reports.",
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
  { icon: "Container", label: "03 · build", title: "Docker image", detail: "GitHub Actions builds it on every PR, pushes to ghcr.io on release", done: true },
  { icon: "Rocket", label: "04 · deploy", title: "Deploy", detail: "GitHub Actions → GitHub Pages, served through Cloudflare", done: true },
  { icon: "HeartPulse", label: "05 · monitor", title: "Monitor", detail: "UptimeRobot: checks every 5 minutes, email alerts", done: true },
];

// Pipeline puzzle: the cards shuffle and the visitor puts them back in order
export const PIPELINE_GAME = {
  start: "Play: put the pipeline in order",
  hint: "Tap two cards to swap them, or drag one onto another.",
  hiddenLabel: "?? · ????",
  status: (inPlace, total, moves) =>
    `${inPlace} / ${total} in place · ${moves} ${moves === 1 ? "move" : "moves"}`,
  won: (moves) => `Pipeline fixed in ${moves} ${moves === 1 ? "move" : "moves"} ✓`,
  again: "Play again",
  exit: "Show the answer",
  close: "Close",
};

export const SKILLS = [
  {
    icon: "Siren",
    level: "daily · 5.5+ yrs",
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
    level: "daily · 5.5+ yrs",
    title: "Monitoring & Observability",
    proof:
      "Investigate production alerts and logs to find impact and cause before users escalate.",
    tags: ["Dynatrace", "Kibana (ELK)", "Grafana", "REST API troubleshooting"],
  },
  {
    icon: "Database",
    level: "hands-on",
    title: "Backend & Data",
    proof:
      "Designed and built two internal full-stack tools, and fix production data issues with SQL and PL/SQL.",
    tags: [
      "Python",
      "FastAPI",
      "Node.js / Express",
      "React",
      "TypeScript",
      "PostgreSQL",
      "SQL Server",
      "DuckDB",
      "SQL",
      "PL/SQL",
    ],
  },
  {
    icon: "Container",
    level: "hands-on · still learning",
    title: "DevOps & Cloud",
    proof:
      "Package my tools with Docker and Docker Compose, and run the CI/CD pipeline for this site with GitHub Actions. Now learning Kubernetes.",
    // A tag ending in "(learning)" renders that part in muted text (Skills.jsx)
    tags: [
      "Linux",
      "Git",
      "Docker",
      "Docker Compose",
      "GitHub Actions",
      "Azure (AZ-900, AI-900)",
    ],
  },
];

// Slim strip under the skills grid: a label and the tools as tag pills
export const SKILLS_NOTE = {
  label: "AI coding tools",
  tools: ["Claude Code", "Microsoft Copilot"],
};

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
