// Set live: true as each step goes live, to remove its "coming soon" tag.
const STEPS = [
  { label: "01 · code", title: "Code", detail: "GitHub", live: true },
  { label: "02 · ci", title: "CI", detail: "GitHub Actions: lint, build", live: false },
  { label: "03 · build", title: "Docker image", detail: "Containerised build", live: false },
  { label: "04 · deploy", title: "Deploy", detail: "Hostinger", live: false },
  { label: "05 · monitor", title: "Monitor", detail: "Uptime check", live: false },
];

function Pipeline() {
  return (
    <section id="pipeline" className="section" aria-labelledby="pipeline-title">
      <div className="container">
        <p className="section-label reveal">// pipeline</p>
        <h2 id="pipeline-title" className="section-title reveal">
          How this site is built
        </h2>

        <ol className="pipeline reveal">
          {STEPS.map((step) => (
            <li key={step.label} className="card step">
              <span className="step-label">{step.label}</span>
              <h3>{step.title}</h3>
              <p>{step.detail}</p>
              {!step.live && <span className="tag tag-soon">coming soon</span>}
            </li>
          ))}
        </ol>

        <p className="pipeline-note muted reveal">
          Pipeline details and source in the{" "}
          <a
            href="https://github.com/BalajiJ234/portfolio"
            target="_blank"
            rel="noreferrer"
          >
            GitHub repo
          </a>
          .
        </p>
      </div>
    </section>
  );
}

export default Pipeline;
