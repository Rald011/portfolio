const groups = [
  {
    title: "Frontend",
    icon: "🎨",
    skills: ["React", "Next.js", "TypeScript", "HTML/CSS", "Tailwind CSS", "Framer Motion"],
  },
  {
    title: "Backend & Data",
    icon: "⚙️",
    skills: ["Node.js", "REST APIs", "Supabase", "Firebase", "PostgreSQL", "Prisma"],
  },
  {
    title: "Tools & Practices",
    icon: "🛠️",
    skills: ["Git & GitHub", "Figma", "Vercel", "Accessibility", "Responsive Design", "Testing"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Toolbox</span>
          <h2 className="section-title">Skills &amp; technologies</h2>
          <p className="section-sub">
            The stack I reach for when turning ideas into dependable, production-ready
            interfaces.
          </p>
        </div>
        <div className="skills-grid">
          {groups.map((group) => (
            <div key={group.title} className="skill-card">
              <h3>
                <span aria-hidden="true">{group.icon}</span>
                {group.title}
              </h3>
              <div className="tags">
                {group.skills.map((skill) => (
                  <span key={skill} className="tag">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
