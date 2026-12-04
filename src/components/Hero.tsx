import { Fragment, type CSSProperties } from "react";
import { projects } from "@/data/projects";
import { profile } from "@/data/profile";
import CursorGlow from "@/components/CursorGlow";
import Magnetic from "@/components/Magnetic";

const title = "I build software for everyday use.";

export default function Hero() {
  let letterIndex = 0;
  const titleLines = ["I build software", "for everyday use."].map((line) =>
    line.split(" ").map((word) =>
      word.split("").map((char) => {
        const delay = 40 + letterIndex * 10;
        letterIndex += 1;
        return { char, delay };
      }),
    ),
  );

  return (
    <section id="top" className="hero">
      <CursorGlow />
      <div className="container">
        <div className="hero-meta">
          <div className="hero-meta-inner">
            <span>{profile.name}, Information Technology student</span>
            <span className="hero-meta-right">
              <span>{profile.city}</span>
              <span className="hero-status">
                <span className="hero-status-mark" aria-hidden="true" />
                {profile.availability}
              </span>
            </span>
          </div>
        </div>

        <div className="hero-main">
          <div className="hero-lead">
            <h1 className="hero-title" aria-label={title}>
              {titleLines.map((words, lineIndex) => (
                <span className="hero-line" key={lineIndex} aria-hidden="true">
                  {words.map((letters, wordIndex) => (
                    <Fragment key={wordIndex}>
                      <span className="hero-word">
                        {letters.map((letter, letterIndex) => (
                          <span className="hero-letter-mask" key={letterIndex}>
                            <span
                              className="hero-letter"
                              style={
                                {
                                  "--d": `${letter.delay}ms`,
                                } as CSSProperties
                              }
                            >
                              {letter.char}
                            </span>
                          </span>
                        ))}
                      </span>
                      {wordIndex < words.length - 1 ? " " : null}
                    </Fragment>
                  ))}
                </span>
              ))}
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
              <a href="#projects">View all</a>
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
            </ul>
          </aside>
        </div>
      </div>
    </section>
  );
}
