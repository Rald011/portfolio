import ProjectCard from "@/components/ProjectCard";
import Reveal from "@/components/Reveal";
import CursorGlow from "@/components/CursorGlow";
import MaskText from "@/components/MaskText";
import { type CSSProperties } from "react";
import { projects } from "@/data/projects";

export default function Projects() {
  return (
    <section id="projects" className="section projects" tabIndex={-1}>
      <CursorGlow />
      <div className="container">
        <div className="projects-head">
          <h2 className="projects-title">
            <MaskText text="Selected work" />
          </h2>
          <div
            className="projects-intro reveal-step"
            style={{ "--step": 1 } as CSSProperties}
          >
            <p>
              A mix of Android apps and web tools, each built around the person
              using it.
            </p>
            <span className="projects-count">
              {projects.length} projects, with code and screenshots where
              available.
            </span>
          </div>
        </div>
        <div className="project-list">
          {projects.map((project, index) => (
            <Reveal key={project.slug} delay={Math.min(index * 110, 300)}>
              <ProjectCard {...project} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
