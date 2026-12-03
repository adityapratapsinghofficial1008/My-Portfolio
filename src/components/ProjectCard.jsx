import { ArrowUpRightIcon } from "./Icons.jsx";
import BillAiPreview from "./BillAiPreview.jsx";

export default function ProjectCard({ project, index }) {
  const isBillAi = project.id === "billai";

  return (
    <article className={`project ${index === 0 ? "first " : ""}reveal`}>
      <div className="shot">
        <div className="bar">
          <i />
          <i />
          <i />
          <span>{project.barLabel}</span>
        </div>
        <div className="body">
          {isBillAi ? (
            <BillAiPreview />
          ) : (
            <img className="p-img" src={project.image} alt={project.imageAlt} loading="lazy" />
          )}
        </div>
        <a
          className="go"
          href={project.featuredHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={project.featuredLabel}
        >
          <ArrowUpRightIcon />
        </a>
      </div>

      <div className="p-copy">
        <div className="idx">
          <span className="mono mono-a">{String(index + 1).padStart(2, "0")}</span>
          <span className="mono">{project.meta}</span>
        </div>
        <h3>
          {project.name}
          <span className="sub">{project.subtitle}</span>
        </h3>
        <p>{project.description}</p>
        <div className="stack">
          {project.technologies.map((technology) => (
            <span key={technology}>{technology}</span>
          ))}
        </div>
        <div className="p-links">
          {project.actions.map((action) => (
            <a
              className="p-link"
              href={action.href}
              key={action.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {action.label} <ArrowUpRightIcon size={11} />
            </a>
          ))}
        </div>
      </div>
    </article>
  );
}
