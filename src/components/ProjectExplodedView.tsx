"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import type { ProjectExplodedView as ProjectExplodedViewData } from "@/data/projects";

// Four plates, 46 units tall with a 12 unit gap, staggered 6 units right per layer.
const PLATE_HEIGHT = 46;
const PLATE_STEP = 58;
const PLATE_STAGGER = 6;

export default function ProjectExplodedView({
  caption,
  layers,
}: ProjectExplodedViewData) {
  const figureRef = useRef<HTMLElement>(null);
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      typeof IntersectionObserver === "undefined"
    ) {
      return;
    }

    const figure = figureRef.current;
    if (!figure) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setCollapsed(false);
          observer.disconnect();
        } else {
          setCollapsed(true);
        }
      },
      { threshold: 0.35 },
    );
    observer.observe(figure);

    return () => observer.disconnect();
  }, []);

  return (
    <figure
      ref={figureRef}
      className={`project-extra exploded-view${collapsed ? " is-collapsed" : ""}`}
    >
      <svg
        className="exploded-view-svg"
        viewBox="0 0 360 260"
        width="100%"
        height="auto"
        role="img"
        aria-label={`Layers, top to bottom: ${layers.join(", ")}`}
      >
        {layers.map((label, index) => (
          <g
            className="exploded-view-layer"
            key={label}
            style={{ "--i": index } as CSSProperties}
          >
            <rect
              className="exploded-view-plate"
              x={24 + index * PLATE_STAGGER}
              y={20 + index * PLATE_STEP}
              width="300"
              height={PLATE_HEIGHT}
              rx="8"
            />
            <text
              className="exploded-view-label"
              x={38 + index * PLATE_STAGGER}
              y={20 + index * PLATE_STEP + 28}
            >
              {label}
            </text>
          </g>
        ))}
      </svg>
      {caption && <figcaption className="exploded-view-caption">{caption}</figcaption>}
    </figure>
  );
}
