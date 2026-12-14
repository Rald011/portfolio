"use client";

import { useState } from "react";

export default function BisayaDemo({
  code,
  output,
}: {
  code: string;
  output: string;
}) {
  const [view, setView] = useState<"code" | "output">("code");

  return (
    <div className="project-extra bisaya-demo">
      <div
        role="group"
        aria-label="Bisaya example view"
        className="bisaya-demo-tabs"
      >
        <button
          type="button"
          className="bisaya-demo-tab"
          aria-pressed={view === "code"}
          onClick={() => setView("code")}
        >
          Code
        </button>
        <button
          type="button"
          className="bisaya-demo-tab"
          aria-pressed={view === "output"}
          onClick={() => setView("output")}
        >
          Output
        </button>
      </div>
      <pre className="bisaya-demo-panel">
        <code>{view === "code" ? code : output}</code>
      </pre>
    </div>
  );
}
