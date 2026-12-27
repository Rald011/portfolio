import { projects } from "@/data/projects";
import { profile } from "@/data/profile";
import Magnetic from "@/components/Magnetic";

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="container">
        <div className="hero-meta">
          <div className="hero-meta-inner">
            <span className="hero-meta-tile hero-meta-name">
              {profile.name}, Information Technology student
            </span>
            <span className="hero-meta-right">
              <span className="hero-meta-tile">{profile.city}</span>
              <span className="hero-meta-tile hero-status">
                <span className="hero-status-mark" aria-hidden="true" />
                {profile.availability}
              </span>
            </span>
          </div>
        </div>

        <div className="hero-main">
          <div className="hero-lead">
            <h1 className="hero-title">
              I build software
              <br />
              for everyday use.
            </h1>
            <p className="hero-lede">
              <span className="hero-lede-inner">
                I&apos;m a second-year Information Technology student in Davao
                City. I work in Java, Kotlin, JavaScript, and Python. I build
                Android apps and web projects around the person using them.
              </span>
            </p>
            <div className="hero-cta">
              <Magnetic>
                <a href="#projects" className="btn btn-primary">
                  See the work
                </a>
              </Magnetic>
              <Magnetic>
                <a
                  href={profile.resume}
                  className="btn btn-ghost resume-link"
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  Resume
                  <span className="sr-only"> (PDF, opens in a new tab)</span>
                </a>
              </Magnetic>
              <Magnetic>
                <a href={`mailto:${profile.email}`} className="hero-link">
                  Email me
                </a>
              </Magnetic>
            </div>
          </div>

          <aside className="hero-index" aria-label="Selected work">
            <div className="hero-index-head">
              <span>Selected work</span>
            </div>
            <ul className="hero-index-list">
              {projects.map((project) => (
                <li key={project.slug}>
                  <a href={`#project-${project.slug}`}>
                    <span className="hero-index-title">{project.title}</span>
                    <span className="hero-index-category">
                      {project.category}
                    </span>
                  </a>
                </li>
              ))}
              <li>
                <a href="#projects" className="hero-index-all">
                  <span className="hero-index-title">View all</span>
                </a>
              </li>
            </ul>
          </aside>
        </div>
      </div>
    </section>
  );
}
