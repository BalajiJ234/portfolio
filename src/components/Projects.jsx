function Projects() {
  return (
    <section id="projects">
      <h2>Projects</h2>
      <ul>
        <li>
          <strong>ops-atlas</strong> – Logs viewer and log analytics tool, with
          one log ingest process feeding both views.
        </li>
        <li>
          <strong>DevOps hands-on</strong> – CI/CD pipelines with GitHub
          Actions; Dockerized a React + Node.js app and deployed it on AWS EC2.
        </li>
        {/* TODO: replace with your one-line LifeSync description */}
        <li>
          <strong>LifeSync</strong> – Personal project.
        </li>
      </ul>
    </section>
  );
}

export default Projects;
