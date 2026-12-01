import type { Project } from "@/data/projects";

export default function ProjectCard({
  slug,
  title,
  category,
  description,
  tags,
  href,
}: Project) {
  return (
    <article id={`project-${slug}`} className="project-row">
      <div className="project-cat">{category}</div>
      <div className="project-body">
        <h3 className="project-title">
          <a href={href} target="_blank" rel="noreferrer noopener">
            {title}
          </a>
        </h3>
        <p className="project-desc">{description}</p>
      </div>
      <div className="project-side">
        <p className="project-tags">{tags.join(", ")}</p>
        <a
          className="project-link"
          href={href}
          target="_blank"
          rel="noreferrer noopener"
        >
          View repo
          <svg
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M7 17 17 7M9 7h8v8" />
          </svg>
        </a>
      </div>
    </article>
  );
}
