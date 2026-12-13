import CursorGlow from "@/components/CursorGlow";
import MaskText from "@/components/MaskText";
import SkillsMarquee from "@/components/SkillsMarquee";
import { type CSSProperties } from "react";
import { skills } from "@/data/skills";

const itemStart = (groupIndex: number) =>
  skills
    .slice(0, groupIndex)
    .reduce((total, group) => total + group.items.length, 0);

const marqueeItems = skills.flatMap((group) => group.items);

export default function Skills() {
  return (
    <section id="skills" className="section skills" tabIndex={-1}>
      <CursorGlow />
      <div className="container">
        <div className="skills-head">
          <h2 className="skills-title">
            <MaskText text="Skills" />
          </h2>
          <p
            className="skills-head-copy reveal-step"
            style={{ "--step": 1 } as CSSProperties}
          >
            The languages, frameworks, tools, and concepts I use in side projects.
          </p>
        </div>
        <SkillsMarquee items={marqueeItems} />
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
                    {itemIndex < group.items.length - 1 ? "," : ""}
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
