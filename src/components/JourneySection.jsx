import SectionHeading from "./SectionHeading.jsx";

const roles = [
  {
    when: "Oct 2026 — present",
    title: "Junior Developer",
    place: "NexusLink · Early-stage startup",
    description:
      "Turning the official site's UI/UX into responsive React components, refactoring a disorganised repository into something maintainable, and building backend auth with Node, Express and PostgreSQL.",
  },
  {
    when: "Jul 2026 — present",
    title: "Web Developer",
    place: "OWASP TCET Club · Thakur College of Engineering and Technology",
    description:
      "Building and maintaining web projects for the college's OWASP club, where security thinking is part of how the work gets done.",
  },
  {
    when: "Jun 2026",
    title: "AI Web Developer",
    place: "InAmigos Foundation",
    description:
      "Prompt engineering and AI-assisted workflows for prototyping, then tested and refined layouts for usability, and fixed bugs across the foundation's official website.",
  },
];

const hackathons = [
  "KLEOS 4.0 · National level",
  "Build with KodeMaster AI",
  "Pragati 2.0",
  "Build-it On Launch Rush",
];

export default function JourneySection() {
  return (
    <section className="section" id="path">
      <div className="wrap">
        <SectionHeading number="04" note="Started with an idea · kept shipping">
          The path
        </SectionHeading>

        <div className="journey-grid">
          <div className="journey-copy reveal">
            <h2>
              Three roles.
              <br />
              <em>One direction.</em>
            </h2>
            <p>
              I started writing production code in June 2026 and haven&apos;t stopped. Each role
              added a layer: AI-assisted prototyping, then web work for my college&apos;s OWASP club,
              then a backend with auth and a repository nobody wanted to touch.
            </p>
            <div className="edu">
              <b>B.E. Computer Science &amp; Cyber Security</b>
              <span>Thakur College of Engineering and Technology, Mumbai</span>
              <span>
                Aug 2025 — present · First year: <em>8.87 / 10</em>
              </span>
            </div>
            <div className="pull">
              I&apos;d rather show you a <em>deployed URL</em> than describe one.
            </div>
          </div>

          <ol className="timeline reveal">
            {roles.map((role) => (
              <li key={role.title}>
                <div className="when">{role.when}</div>
                <div className="what">{role.title}</div>
                <div className="where">{role.place}</div>
                <p>{role.description}</p>
              </li>
            ))}
          </ol>
        </div>

        <div className="hack reveal">
          <div className="mono">Hackathons</div>
          {hackathons.map((hackathon) => (
            <span className="chip" key={hackathon}>
              {hackathon}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
