import { ArrowRightIcon, ArrowUpRightIcon } from "./Icons.jsx";
import { additionalProject, projects } from "../data/projects.js";
import ProjectCard from "./ProjectCard.jsx";
import SectionHeading from "./SectionHeading.jsx";

export default function WorkSection() {
  return (
    <section className="section" id="work">
      <div className="wrap">
        <SectionHeading number="02" note="Built. Shipped. Still running.">
          Selected work
        </SectionHeading>

        <div className="work-intro reveal">
          <h2>
            Ideas are a start.
            <br />
            <em>This is the work.</em>
          </h2>
          <div className="work-side">
            From an AI gateway that tracks what every token costs, to a learning platform that
            quizzes you mid-video. A few things I&apos;ve built and put online.
          </div>
        </div>

        {projects.map((project, index) => (
          <ProjectCard project={project} index={index} key={project.id} />
        ))}

        <div className="more-hd reveal">
          <div className="mono">More ways I build</div>
          <div className="mono">01 / 01</div>
        </div>
        <ul className="more reveal">
          <li className="first">
            <a href={additionalProject.href} target="_blank" rel="noopener noreferrer">
              <span className="n">06</span>
              <span className="t">
                {additionalProject.name}
                <small>{additionalProject.description}</small>
              </span>
              <span className="arrow">
                <ArrowUpRightIcon size={13} />
              </span>
            </a>
          </li>
        </ul>
        <a
          className="all-link reveal"
          href="https://github.com/adityapratapsinghofficial1008"
          target="_blank"
          rel="noopener noreferrer"
        >
          Explore all repositories <ArrowRightIcon />
        </a>
      </div>
    </section>
  );
}
