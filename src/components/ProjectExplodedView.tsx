import type { ProjectExplodedView as ProjectExplodedViewData } from "@/data/projects";

// Four plates, 46 units tall with a 12 unit gap, staggered 6 units right per layer.
const PLATE_HEIGHT = 46;
const PLATE_STEP = 58;
const PLATE_STAGGER = 6;

export default function ProjectExplodedView({
  caption,
  layers,
}: ProjectExplodedViewData) {
  return (
    <figure className="project-extra exploded-view">
      <svg
        className="exploded-view-svg"
        viewBox="0 0 360 260"
        width="100%"
        height="auto"
        role="img"
        aria-label={`Layers, top to bottom: ${layers.join(", ")}`}
      >
        {layers.map((label, index) => (
          <g className="exploded-view-layer" key={label}>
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
