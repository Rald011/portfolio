import MaskText from "@/components/MaskText";
import { skills } from "@/data/skills";

const itemStart = (groupIndex: number) =>
  skills
    .slice(0, groupIndex)
    .reduce((total, group) => total + group.items.length, 0);

const marqueeItems = skills.flatMap((group) => group.items);

export default function Skills() {
  return (
    <section id="skills" className="section skills">
      <div className="container">
        <div className="skills-head">
          <h2 className="skills-title">
            <MaskText text="Skills" />
          </h2>
          <p>The languages, frameworks, tools, and concepts I use in side projects.</p>
        </div>
        <div className="skills-marquee" aria-hidden="true">
          <div className="skills-marquee-track">
            {[...marqueeItems, ...marqueeItems].map((item, index) => (
              <span className="skills-marquee-item" key={`${item}-${index}`}>
                {item}
              </span>
            ))}
          </div>
        </div>
        <dl className="skills-list">
          {skills.map((group, groupIndex) => (
            <div key={group.group} className="skill-row">
              <dt>{group.group}</dt>
              <dd>
                {group.items.map((item, itemIndex) => (
                  <span
                    key={item}
                    className="skill-item"
                    style={{
                      transitionDelay: `${
                        (itemStart(groupIndex) + itemIndex) * 45
                      }ms`,
                    }}
                  >
                    {item}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
