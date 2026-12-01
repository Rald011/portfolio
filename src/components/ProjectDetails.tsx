"use client";

import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";

type ProjectDetailsProps = {
  about?: string[];
  features?: string[];
};

export default function ProjectDetails({ about, features }: ProjectDetailsProps) {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  return (
    <div className="project-details">
      <button
        type="button"
        className="project-details-toggle"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
      >
        {open ? "Hide details" : "Project details"}
        <ChevronDown className="project-details-icon" size={14} aria-hidden="true" />
      </button>

      <div
        id={panelId}
        className={`project-details-panel${open ? " is-open" : ""}`}
        aria-hidden={!open}
      >
        <div className="project-details-inner">
          <div className="project-details-body">
            {about?.map((paragraph) => (
              <p key={paragraph} className="project-details-about">
                {paragraph}
              </p>
            ))}
            {features && features.length > 0 && (
              <ul className="project-details-features">
                {features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
