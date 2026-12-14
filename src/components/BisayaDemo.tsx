"use client";

import { useEffect, useRef, useState } from "react";

const TYPE_INTERVAL_MS = 35;

export default function BisayaDemo({
  code,
  output,
  typingEffect = false,
}: {
  code: string;
  output: string;
  typingEffect?: boolean;
}) {
  const [view, setView] = useState<"code" | "output">("code");
  // null means the full string is shown: first render, no JS, reduced motion, no observer.
  const [typed, setTyped] = useState<number | null>(null);
  const [typing, setTyping] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!typingEffect) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;

    const element = rootRef.current;
    if (!element) return;

    setTyped(0);

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) return;
        observer.disconnect();
        setTyping(true);
      },
      { threshold: 0.6 },
    );
    observer.observe(element);

    return () => observer.disconnect();
  }, [typingEffect]);

  useEffect(() => {
    if (!typing || view !== "code") return;

    let count = 0;
    // shortcut: the interval re-renders the whole block each tick, upgrade to per-character spans if it janks.
    const interval = setInterval(() => {
      count += 1;
      setTyped(count);
      if (count >= code.length) clearInterval(interval);
    }, TYPE_INTERVAL_MS);

    return () => clearInterval(interval);
  }, [typing, view, code]);

  const changeView = (next: "code" | "output") => {
    if (next === view) return;
    setView(next);
    if (next === "code" && typed !== null) {
      setTyped(0);
      setTyping(true);
    }
  };

  const fullText = view === "code" ? code : output;
  const visibleText =
    view === "code" && typed !== null ? code.slice(0, typed) : fullText;

  return (
    <div ref={rootRef} className="project-extra bisaya-demo">
      <div
        role="group"
        aria-label="Bisaya example view"
        className="bisaya-demo-tabs"
      >
        <button
          type="button"
          className="bisaya-demo-tab"
          aria-pressed={view === "code"}
          onClick={() => changeView("code")}
        >
          Code
        </button>
        <button
          type="button"
          className="bisaya-demo-tab"
          aria-pressed={view === "output"}
          onClick={() => changeView("output")}
        >
          Output
        </button>
      </div>
      <pre className="bisaya-demo-panel">
        <code aria-hidden="true">{visibleText}</code>
        <span className="sr-only">{fullText}</span>
      </pre>
    </div>
  );
}
