import ProjectCard from "@/components/ProjectCard";

const projects = [
  {
    title: "Andan-Davao",
    description:
      "A local discovery platform showcasing the food, culture, and hidden gems of Davao — built with a focus on fast browsing and a friendly mobile-first experience.",
    tags: ["Next.js", "TypeScript", "Tailwind"],
    icon: "🌏",
    href: "https://github.com/Rald011/Andan-Davao",
  },
  {
    title: "connectapp",
    description:
      "A real-time messaging app with authentication, presence, and responsive chat threads designed to keep conversations flowing across devices.",
    tags: ["React", "Firebase", "Realtime"],
    icon: "💬",
    href: "https://github.com/Rald011/connectapp",
  },
  {
    title: "FocusMode",
    description:
      "A productivity companion that blocks distractions, runs focus sessions, and tracks streaks with a clean, minimal dashboard.",
    tags: ["React", "Pomodoro", "UX"],
    icon: "🎯",
    href: "https://github.com/Rald011/FocusMode",
  },
  {
    title: "student-card-app",
    description:
      "A digital student ID and records manager with QR check-in, offline-first storage, and an admin panel for verifying student data.",
    tags: ["Next.js", "Supabase", "QR"],
    icon: "🎓",
    href: "https://github.com/Rald011/student-card-app",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Selected work</span>
          <h2 className="section-title">Projects I&apos;m proud of</h2>
          <p className="section-sub">
            A mix of full-stack web apps and tools built to solve real problems —
            each one shipped, iterated, and maintained.
          </p>
        </div>
        <div className="projects-grid">
          {projects.map((project) => (
            <ProjectCard key={project.title} {...project} />
          ))}
        </div>
      </div>
    </section>
  );
}
