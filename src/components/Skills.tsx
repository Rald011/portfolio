import { skills } from "@/data/skills";

export default function Skills() {
  return (
    <section id="skills" className="section skills">
      <div className="container">
        <div className="skills-head">
          <h2 className="skills-title">Skills</h2>
          <p>The languages, frameworks, tools, and concepts I use in coursework and side projects.</p>
        </div>
        <dl className="skills-list">
          {skills.map((group) => (
            <div key={group.group} className="skill-row">
              <dt>{group.group}</dt>
              <dd>{group.items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
