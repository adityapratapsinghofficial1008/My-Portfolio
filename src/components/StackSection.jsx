import { marqueeTechnologies, technologyGroups } from "../data/stack.js";
import SectionHeading from "./SectionHeading.jsx";

export default function StackSection() {
  const marqueeItems = [...marqueeTechnologies, ...marqueeTechnologies];

  return (
    <section className="section" id="stack">
      <div className="wrap">
        <SectionHeading number="03" note="Chosen for the job, not the trend">
          The stack
        </SectionHeading>
        <h2 className="reveal">
          Tools are a means.
          <br />
          <em>The shipped thing is the end.</em>
        </h2>

        <div className="marquee" aria-hidden="true">
          <div className="marquee-track">
            {marqueeItems.map((technology, index) => (
              <span key={`${technology}-${index}`}>{technology}</span>
            ))}
          </div>
        </div>

        <div className="stack-grid reveal">
          {technologyGroups.map((group) => (
            <div className="card" key={group.title}>
              <h4>{group.title}</h4>
              <ul>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
