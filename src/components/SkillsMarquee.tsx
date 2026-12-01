"use client";

import { useState } from "react";

export default function SkillsMarquee({ items }: { items: string[] }) {
  const [paused, setPaused] = useState(false);

  return (
    <div className="skills-ticker">
      <div className="skills-marquee" aria-hidden="true">
        <div className={`skills-marquee-track${paused ? " is-paused" : ""}`}>
          {[...items, ...items].map((item, index) => (
            <span className="skills-marquee-item" key={`${item}-${index}`}>
              {item}
            </span>
          ))}
        </div>
      </div>
      <button
        type="button"
        className="marquee-toggle"
        onClick={() => setPaused((value) => !value)}
      >
        {paused ? "Play ticker" : "Pause ticker"}
      </button>
    </div>
  );
}
