import { ArrowUpRightIcon } from "./Icons.jsx";

const proofPoints = [
  { value: "06", suffix: "+", label: "Projects shipped — three of them in the last six months" },
  { value: "03", label: "Roles since June 2026, including a current club role at college" },
  { value: "8.87", suffix: "/10", label: "First-year GPA, B.E. Computer Science & Cyber Security" },
];

export default function ProofStrip() {
  return (
    <section className="proof" aria-label="At a glance">
      {proofPoints.map((point) => (
        <div className="cell reveal" key={point.value}>
          <div className="num">
            {point.value}
            {point.suffix && <sup>{point.suffix}</sup>}
          </div>
          <div className="lbl">{point.label}</div>
        </div>
      ))}
      <div className="cell last reveal">
        <div className="mono">
          The work.
          <br />
          The real-world impact.
        </div>
        <a href="#work" className="arrow-link">
          See it <ArrowUpRightIcon size={11} />
        </a>
      </div>
    </section>
  );
}
