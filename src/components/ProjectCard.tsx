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
  context,
  repo,
  demo,
  paper,
  links: additionalLinks,
  images,
  about,
  features,
}: Project) {
  const primaryHref = repo ?? demo;
  const detailFeatures =
    features && features.length > 2 ? features.slice(2) : undefined;
  const hasDetails = Boolean(about?.length || detailFeatures?.length);

  const links = [
    demo ? { label: "Live demo", href: demo } : null,
    repo ? { label: "GitHub", href: repo } : null,
    ...(additionalLinks ?? []),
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
        {context && <p className="project-context">{context}</p>}
        <p className="project-desc">{description}</p>
        {features && features.length > 0 && (
          <ul className="project-details-features project-highlights">
            {features.slice(0, 2).map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        )}
      </div>

      <div className="project-side">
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

      {images && images.length > 0 && (
        <div
          className={`project-gallery${
            slug === "connectapp" ? " project-gallery--natural" : ""
          }`}
        >
          {images.map((image) => (
            <figure key={image.src} className="project-gallery-item">
              <a
                href={image.src}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open screenshot full size${
                  image.caption ? `: ${image.caption}` : ""
                }`}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  width={image.width}
                  height={image.height}
                  sizes="(min-width: 640px) 190px, 45vw"
                />
              </a>
              {image.caption && <figcaption>{image.caption}</figcaption>}
            </figure>
          ))}
        </div>
      )}

      {hasDetails && (
        <ProjectDetails about={about} features={detailFeatures} />
      )}
    </article>
  );
}
