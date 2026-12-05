"use client";

import { type ReactNode, useEffect, useRef } from "react";

export default function GithubGraphScroll({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    element.scrollLeft = element.scrollWidth - element.clientWidth;
  }, []);

  return (
    <div ref={ref} className="github-graph-scroll">
      {children}
    </div>
  );
}
