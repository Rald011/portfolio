import ProjectCard from "@/components/ProjectCard";
import Reveal from "@/components/Reveal";
import { projects } from "@/data/projects";

export default function Projects() {
  return (
    <section id="projects" className="section projects">
      <div className="container">
        <div className="projects-head">
          <h2 className="projects-title">Selected work</h2>
          <div className="projects-intro">
            <p>
              A mix of Android apps, web tools, and coursework, each built around
              the person using it.
            </p>
            <span className="projects-count">
              {projects.length} projects, with code and screenshots where
              available.
            </span>
          </div>
        </div>
        <div className="project-list">
          {projects.map((project, index) => (
            <Reveal key={project.slug} delay={index * 60}>
              <ProjectCard {...project} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
