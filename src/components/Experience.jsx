function Experience() {
  return (
    <section id="experience">
      <h2>Experience</h2>

      <article>
        <h3>Consultant, Capgemini</h3>
        <p>
          Client: TAMM, Department of Government Enablement (DGE), Abu Dhabi
        </p>
        <p>
          Apr 2021 – Present · Onsite Abu Dhabi (2025 – Present), previously
          India
        </p>

        <h4>TAMM Ops team – Application L2.5 Support</h4>
        <ul>
          <li>
            Provide L2.5 application support for TAMM services, resolving
            incidents and keeping the platform stable.
          </li>
          <li>
            Perform root cause analysis using Kibana, Dynatrace and code-level
            debugging; run impact analysis on Dynatrace alerts.
          </li>
          <li>
            Work with development, API integration and network teams to resolve
            integration issues.
          </li>
          <li>
            Resolve data issue tickets with SQL and PL/SQL, including queries
            that combine services into user-specific dashboards.
          </li>
          <li>
            Guide the team onboarding new services on Stage and Production, and
            coordinate change tasks (CTASKs) under change requests.
          </li>
          <li>
            Run knowledge transfer sessions for the L2 support team on incident
            triage and troubleshooting.
          </li>
        </ul>

        <h4>Internal tools & automation</h4>
        <ul>
          <li>
            <strong>Service Onboarding Automation</strong> – Built and rolled out
            a full-stack tool that turns approved onboarding kits (Excel) into
            validated database changes. Writes to Stage through approved
            requests and generates Production SQL with rollback scripts for the
            DB team under a change request. Stack: React + TypeScript,
            Node.js/Express, PostgreSQL, Docker, backend tests.
          </li>
          <li>
            Built a small internal app to speed up a recurring Dynatrace-alert
            impact analysis task.
          </li>
        </ul>
      </article>

      <article>
        <h3>Front End Developer, Round's Edge Technologies</h3>
        <p>Client: Edenred (UAE)</p>
        <p>Sep 2020 – Feb 2021 · Coimbatore, India</p>
        <ul>
          <li>
            Built front-end screens for a payroll management system for Edenred
            UAE using ReactJS, SASS, HTML5 and CSS3.
          </li>
        </ul>
      </article>

      <article>
        <h3>Web Developer Intern, Crew Foundry</h3>
        <p>Dec 2019 – May 2020 · Bengaluru, India</p>
      </article>
    </section>
  );
}

export default Experience;
