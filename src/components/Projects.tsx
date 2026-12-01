import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/data/projects";

export default function Projects() {
  return (
    <section id="projects" className="section projects">
      <div className="container">
        <div className="projects-head">
          <h2 className="projects-title">Selected work</h2>
          <div className="projects-intro">
            <p>
              A set of shipped projects for local places, daily routines, and the
              people using them.
            </p>
            <span className="projects-count">
              {projects.length} projects, all built and maintained.
            </span>
          </div>
        </div>
        <div className="project-list">
          {projects.map((project) => (
            <ProjectCard key={project.slug} {...project} />
          ))}
        </div>
      </div>
    </section>
  );
}
