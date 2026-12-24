import { useRef, useState } from "react";
import {
  Check,
  Container,
  GitBranch,
  HeartPulse,
  Play,
  PlayCircle,
  RotateCcw,
  Rocket,
  Workflow,
  X,
} from "lucide-react";
import { PIPELINE, PIPELINE_GAME as GAME, SITE } from "../data/content";
import { GitHubIcon, Icon, SectionLabel } from "./Icons";

const STEP_ICONS = { GitBranch, PlayCircle, Container, Rocket, HeartPulse };
const IN_ORDER = PIPELINE.map((_, i) => i);

// Shuffled order with at most one card already in place (never solved)
function shuffled() {
  let order;
  do {
    order = [...IN_ORDER];
    for (let i = order.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [order[i], order[j]] = [order[j], order[i]];
    }
  } while (order.filter((step, pos) => step === pos).length > 1);
  return order;
}

function Pipeline() {
  // mode: "view" (normal section), "play" (puzzle), "won" (solved)
  const [mode, setMode] = useState("view");
  const [order, setOrder] = useState(IN_ORDER); // order[position] = step index
  const [selected, setSelected] = useState(null); // position picked first
  const [moves, setMoves] = useState(0);
  const dragFrom = useRef(null);

  const playing = mode === "play";
  const inPlace = order.filter((step, pos) => step === pos).length;

  function start() {
    setOrder(shuffled());
    setSelected(null);
    setMoves(0);
    setMode("play");
  }

  function stop() {
    setOrder(IN_ORDER);
    setSelected(null);
    setMode("view");
  }

  function swap(a, b) {
    if (a === b) return;
    const next = [...order];
    [next[a], next[b]] = [next[b], next[a]];
    setOrder(next);
    setMoves(moves + 1);
    setSelected(null);
    if (next.every((step, pos) => step === pos)) setMode("won");
  }

  // tap/click/keyboard: first card is picked, the second one swaps with it
  function pick(pos) {
    if (!playing) return;
    if (selected === null) setSelected(pos);
    else if (selected === pos) setSelected(null);
    else swap(selected, pos);
  }

  return (
    <section id="pipeline" className="section" aria-labelledby="pipeline-title">
      <div className="container">
        <SectionLabel icon={Workflow} className="reveal">
          pipeline
        </SectionLabel>
        <h2 id="pipeline-title" className="section-title reveal">
          How this site is built
        </h2>

        {/* class stays fixed (the reveal script adds is-visible to it);
            the game state lives in data-game */}
        <ol
          className="pipeline reveal"
          data-game={mode === "view" ? undefined : mode}
          style={{ "--steps": PIPELINE.length }}
        >
          {order.map((stepIndex, pos) => {
            const step = PIPELINE[stepIndex];
            const right = stepIndex === pos;
            const state = playing ? (right ? " is-right" : " is-wrong") : "";
            const picked = playing && selected === pos ? " is-picked" : "";
            return (
              <li
                key={step.label}
                className={`card step ${step.done ? "is-live" : "is-soon"}${state}${picked}`}
                style={{ "--i": pos }}
                {...(playing && {
                  role: "button",
                  tabIndex: 0,
                  draggable: true,
                  "aria-pressed": selected === pos,
                  "aria-label": `Position ${pos + 1}: ${step.title}, ${
                    right ? "in place" : "wrong place"
                  }`,
                  onClick: () => pick(pos),
                  onKeyDown: (e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      pick(pos);
                    }
                  },
                  onDragStart: (e) => {
                    dragFrom.current = pos;
                    e.dataTransfer.effectAllowed = "move";
                    e.dataTransfer.setData("text/plain", String(pos)); // Firefox
                  },
                  onDragOver: (e) => e.preventDefault(),
                  onDrop: (e) => {
                    e.preventDefault();
                    if (dragFrom.current !== null) swap(dragFrom.current, pos);
                    dragFrom.current = null;
                  },
                })}
              >
                <span className="step-head">
                  <Icon as={STEP_ICONS[step.icon]} size={20} className="step-icon" />
                  <span className="step-label">{playing ? GAME.hiddenLabel : step.label}</span>
                  {playing && (
                    <Icon as={right ? Check : X} size={16} className="step-mark" />
                  )}
                </span>
                <h3>{step.title}</h3>
                <p>{step.detail}</p>
                {!step.done && <span className="tag tag-soon">planned</span>}
              </li>
            );
          })}
        </ol>

        {/* game controls and live status (read out by screen readers) */}
        <div className="pipeline-game reveal">
          {mode === "view" && (
            <button type="button" className="btn btn-small" onClick={start}>
              <Icon as={Play} size={16} />
              {GAME.start}
            </button>
          )}
          {mode !== "view" && (
            <>
              <p className="pipeline-game-status" aria-live="polite">
                {mode === "won" ? GAME.won(moves) : GAME.status(inPlace, order.length, moves)}
              </p>
              {playing && <p className="pipeline-game-hint muted">{GAME.hint}</p>}
              <span className="pipeline-game-actions">
                <button type="button" className="btn btn-small" onClick={start}>
                  <Icon as={RotateCcw} size={16} />
                  {GAME.again}
                </button>
                <button type="button" className="btn btn-small btn-ghost" onClick={stop}>
                  {mode === "won" ? GAME.close : GAME.exit}
                </button>
              </span>
            </>
          )}
        </div>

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
