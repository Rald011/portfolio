type ProjectCardProps = {
  title: string;
  description: string;
  tags: string[];
  icon: string;
  href?: string;
};

export default function ProjectCard({
  title,
  description,
  tags,
  icon,
  href,
}: ProjectCardProps) {
  return (
    <article className="project-card">
      <div className="project-top">
        <span className="project-icon" aria-hidden="true">
          {icon}
        </span>
        {href ? (
          <a
            className="project-link"
            href={href}
            target="_blank"
            rel="noreferrer noopener"
          >
            View repo
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M7 17 17 7M9 7h8v8" />
            </svg>
          </a>
        ) : (
          <span className="project-link" style={{ opacity: 0.6 }}>
            In progress
          </span>
        )}
      </div>
      <h3 className="project-title">{title}</h3>
      <p className="project-desc">{description}</p>
      <div className="tags">
        {tags.map((tag) => (
          <span key={tag} className="tag">
            {tag}
          </span>
        ))}
      </div>
    </article>
  );
}
