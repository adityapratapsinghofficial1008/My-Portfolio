import { useState } from "react";
import { ArrowUpRightIcon } from "./Icons.jsx";
import SectionHeading from "./SectionHeading.jsx";

const perspectives = [
  {
    id: "build",
    label: "Build",
    title: "Give an idea structure.",
    description:
      "React on the front, Express and PostgreSQL behind it. I take a design, a rough idea, or a broken page and turn it into components, routes, schemas and states — the unglamorous structure that makes a product usable.",
    tags: ["React 19", "Vite", "Tailwind", "Node.js", "Express", "PostgreSQL"],
    tagline: "Frontend to schema, end to end",
  },
  {
    id: "secure",
    label: "Secure",
    title: "Assume someone is watching.",
    description:
      "JWT and bcrypt auth, verifiable emails, scoped API keys, metadata-only logging. My cyber security coursework and OSINT work shaped how I build: collect less, log less, expose less.",
    tags: ["JWT", "bcrypt", "API keys", "Data minimisation", "OSINT"],
    tagline: "Privacy is a design decision, not a feature",
  },
  {
    id: "ship",
    label: "Ship",
    title: "Production is the only demo.",
    description:
      "I've refactored a disorganised repository into something maintainable, fixed bugs across a live foundation website, and deployed client and server separately on Vercel and Render, because “it works locally” isn't the bar.",
    tags: ["Git", "Vercel", "Render", "Refactoring", "Bug fixing"],
    tagline: "Shipped beats clever",
  },
];

function PerspectiveVisual({ type }) {
  if (type === "build") {
    return (
      <svg viewBox="0 0 400 300" fill="none" aria-hidden="true">
        <g stroke="#ff8c59" strokeOpacity=".3">
          <rect x="34" y="40" width="150" height="96" />
          <rect x="34" y="152" width="150" height="96" />
          <rect x="200" y="40" width="166" height="208" />
        </g>
        <g fill="#f1eee8" fillOpacity=".18">
          <rect x="50" y="58" width="70" height="6" />
          <rect x="50" y="74" width="110" height="4" />
          <rect x="50" y="170" width="90" height="6" />
          <rect x="50" y="186" width="60" height="4" />
          <rect x="216" y="58" width="96" height="6" />
          <rect x="216" y="74" width="130" height="4" />
          <rect x="216" y="90" width="80" height="4" />
        </g>
        <g fill="#ff8c59">
          <circle cx="34" cy="40" r="3" />
          <circle cx="200" cy="40" r="3" />
          <circle cx="34" cy="152" r="3" />
        </g>
      </svg>
    );
  }

  if (type === "secure") {
    return (
      <svg viewBox="0 0 400 300" fill="none" aria-hidden="true">
        <g stroke="#ff8c59" strokeOpacity=".35">
          <path d="m200 46 86 34v72c0 52-38 84-86 102-48-18-86-50-86-102V80z" />
          <path d="m200 86 52 20v46c0 32-23 52-52 64-29-12-52-32-52-64v-46z" strokeOpacity=".2" />
        </g>
        <g stroke="#f1eee8" strokeOpacity=".35" strokeWidth="2">
          <path d="M200 128v34" />
          <circle cx="200" cy="120" r="7" />
        </g>
        <g fill="#ff8c59" fillOpacity=".5">
          <circle cx="200" cy="236" r="3" />
        </g>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 400 300" fill="none" aria-hidden="true">
      <g stroke="#ff8c59" strokeOpacity=".32">
        <path d="M40 220h320M40 220V70" />
      </g>
      <g stroke="#ff8c59" strokeOpacity=".55" strokeWidth="2">
        <path d="m58 200 54-32 52 18 54-62 52 26 54-72" />
      </g>
      <circle cx="322" cy="78" r="4" fill="#ff8c59" />
      <g fill="#f1eee8" fillOpacity=".2">
        <rect x="58" y="232" width="46" height="4" />
        <rect x="120" y="232" width="46" height="4" />
        <rect x="182" y="232" width="46" height="4" />
      </g>
    </svg>
  );
}

function PerspectivePanel({ perspective, active }) {
  const { id, title, description, tags, tagline } = perspective;

  return (
    <div
      className={`panel ${active ? "on" : ""}`}
      role="tabpanel"
      id={`p-${id}`}
      aria-labelledby={`t-${id}`}
      hidden={!active}
    >
      <div>
        <h3>{title}</h3>
        <p>{description}</p>
        <div className="tags">
          {tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
        <div className="mono tagline">{tagline}</div>
      </div>
      <div className="visual">
        <PerspectiveVisual type={id} />
      </div>
    </div>
  );
}

export default function AboutSection() {
  const [activePerspective, setActivePerspective] = useState("build");

  return (
    <section className="section" id="about">
      <div className="wrap">
        <SectionHeading number="01" note="A connected perspective">
          The person behind the work
        </SectionHeading>

        <div className="about-grid">
          <div className="about-art reveal">
            <svg className="frame" viewBox="0 0 400 400" fill="none" aria-hidden="true">
              <g stroke="#ff8c59" strokeOpacity=".55">
                <rect x="40" y="40" width="320" height="320" />
                <rect x="82" y="82" width="236" height="236" />
                <rect x="124" y="124" width="152" height="152" />
                <rect x="166" y="166" width="68" height="68" />
              </g>
              <circle cx="200" cy="200" r="30" fill="#ff8c59" fillOpacity=".9" />
            </svg>
            <div className="stamp mono">Structure / 01</div>
          </div>

          <div className="about-copy reveal">
            <h2>
              Code is the starting point.
              <br />
              <em>Products are the point.</em>
            </h2>
            <p>
              I&apos;m a junior full-stack developer and a{" "}
              <strong>Computer Science &amp; Cyber Security</strong> undergraduate in Mumbai. Right
              now I build production UI and backend for an early-stage startup — turning designs
              into responsive React, wiring Node and PostgreSQL behind them, and cleaning up
              codebases that were never written to scale.
            </p>
            <p>
              Most of what I ship sits where AI meets a real product: a gateway that meters what
              every model call costs, a platform that turns a YouTube tutorial into a lesson, a PDF
              into a quiz. I care about the part after the demo —{" "}
              <strong>auth that holds, keys that stay secret, pages that load on a phone.</strong>
            </p>
            <a href="#work" className="link-more">
              Read the work <ArrowUpRightIcon size={11} />
            </a>
            <div className="mono" style={{ marginTop: 30, color: "var(--dim)" }}>
              Engineering mind. Security instinct. Builder&apos;s ambition.
            </div>
          </div>
        </div>

        <div className="persp">
          <div className="lbl mono">Three disciplines. One perspective.</div>
          <div className="tabs" role="tablist" aria-label="Perspectives">
            {perspectives.map((perspective) => (
              <button
                className="tab"
                type="button"
                role="tab"
                aria-selected={activePerspective === perspective.id}
                aria-controls={`p-${perspective.id}`}
                id={`t-${perspective.id}`}
                key={perspective.id}
                onClick={() => setActivePerspective(perspective.id)}
              >
                {perspective.label} <ArrowUpRightIcon size={11} />
              </button>
            ))}
          </div>

          {perspectives.map((perspective) => (
            <PerspectivePanel
              perspective={perspective}
              active={activePerspective === perspective.id}
              key={perspective.id}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
