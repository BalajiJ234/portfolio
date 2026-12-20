import { Container, GitBranch, HeartPulse, PlayCircle, Rocket, Workflow } from "lucide-react";
import { PIPELINE, SITE } from "../data/content";
import { GitHubIcon, Icon, SectionLabel } from "./Icons";

const STEP_ICONS = { GitBranch, PlayCircle, Container, Rocket, HeartPulse };

function Pipeline() {
  return (
    <section id="pipeline" className="section" aria-labelledby="pipeline-title">
      <div className="container">
        <SectionLabel icon={Workflow} className="reveal">
          pipeline
        </SectionLabel>
        <h2 id="pipeline-title" className="section-title reveal">
          How this site is built
        </h2>

        <ol className="pipeline reveal" style={{ "--steps": PIPELINE.length }}>
          {PIPELINE.map((step, i) => (
            <li
              key={step.label}
              className={`card step ${step.done ? "is-live" : "is-soon"}`}
              style={{ "--i": i }}
            >
              <span className="step-head">
                <Icon as={STEP_ICONS[step.icon]} size={20} className="step-icon" />
                <span className="step-label">{step.label}</span>
              </span>
              <h3>{step.title}</h3>
              <p>{step.detail}</p>
              {!step.done && <span className="tag tag-soon">planned</span>}
            </li>
          ))}
        </ol>

        <p className="pipeline-note muted reveal">
          <a
            href={SITE.repo}
            className="pipeline-source"
            target="_blank"
            rel="noreferrer"
          >
            <GitHubIcon />
            Source and workflow: GitHub
            <span className="sr-only">(opens in a new tab)</span>
          </a>
          <a
            href={SITE.status}
            className="pipeline-source"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Icon as={HeartPulse} />
            Live status <span aria-hidden="true">↗</span>
            <span className="sr-only">(UptimeRobot status page, opens in a new tab)</span>
          </a>
        </p>
      </div>
    </section>
  );
}

export default Pipeline;
