import Image from "next/image";
import type { Project } from "@/data/projects";
import ProjectDetails from "@/components/ProjectDetails";

export default function ProjectCard({
  slug,
  title,
  category,
  description,
  stack,
  year,
  status,
  repo,
  demo,
  paper,
  images,
  about,
  features,
}: Project) {
  const shot = images?.[0];
  const primaryHref = repo ?? demo;
  const hasDetails = Boolean(about?.length || features?.length);

  const links = [
    demo ? { label: "Live demo", href: demo } : null,
    repo ? { label: "GitHub", href: repo } : null,
    paper ? { label: "Paper (PDF)", href: paper } : null,
  ].filter((link): link is { label: string; href: string } => link !== null);

  return (
    <article id={`project-${slug}`} className="project-row">
      <div className="project-cat">
        <span className="project-cat-name">{category}</span>
        {year && <span className="project-year">{year}</span>}
      </div>

      <div className="project-body">
        <h3 className="project-title">
          {primaryHref ? (
            <a href={primaryHref} target="_blank" rel="noreferrer noopener">
              {title}
            </a>
          ) : (
            title
          )}
          {status && <span className="project-status">{status}</span>}
        </h3>
        <p className="project-desc">{description}</p>
      </div>

      <div className="project-side">
        {shot && (
          <figure className="project-shot">
            <Image
              src={shot.src}
              alt={shot.alt}
              width={shot.width}
              height={shot.height}
              sizes="(min-width: 900px) 150px, (min-width: 640px) 132px, 160px"
            />
          </figure>
        )}

        <p className="project-tags">{stack.join(", ")}</p>

        {links.length > 0 && (
          <div className="project-links">
            {links.map((link) => (
              <a
                key={link.label}
                className="project-link"
                href={link.href}
                target="_blank"
                rel="noreferrer noopener"
              >
                {link.label}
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
            ))}
          </div>
        )}
      </div>

      {hasDetails && <ProjectDetails about={about} features={features} />}
    </article>
  );
}
