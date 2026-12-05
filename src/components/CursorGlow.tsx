"use client";

import { useEffect, useRef } from "react";

export default function CursorGlow() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const glow = ref.current;
    const section = glow?.closest("section");
    if (!glow || !section) return;

    // Gate per event, not per device: hybrid and coarse-primary devices can still have a mouse.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    let x = 0;
    let y = 0;
    let rect = section.getBoundingClientRect();

    const apply = () => {
      frame = 0;
      glow.style.transform = `translate(${x}px, ${y}px)`;
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      x = event.clientX - rect.left;
      y = event.clientY - rect.top;
      glow.style.opacity = "1";
      if (!frame) frame = window.requestAnimationFrame(apply);
    };

    const onLeave = () => {
      glow.style.opacity = "0";
    };

    const refreshRect = () => {
      rect = section.getBoundingClientRect();
    };

    window.addEventListener("scroll", refreshRect, { passive: true });
    window.addEventListener("resize", refreshRect, { passive: true });
    section.addEventListener("pointermove", onMove);
    section.addEventListener("pointerleave", onLeave);

    return () => {
      window.removeEventListener("scroll", refreshRect);
      window.removeEventListener("resize", refreshRect);
      section.removeEventListener("pointermove", onMove);
      section.removeEventListener("pointerleave", onLeave);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return <div ref={ref} className="cursor-glow" aria-hidden="true" />;
}
