"use client";

import { useEffect, useRef } from "react";

export default function ScrollEffects() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const root = document.documentElement;
      const max = root.scrollHeight - window.innerHeight;
      const top = window.scrollY;
      const progress = max > 0 ? Math.min(top / max, 1) : 0;

      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${progress})`;
      }

      root.classList.toggle("is-scrolled", top > 24);
    };

    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });

    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const index = document.querySelector<HTMLElement>(".hero-index");
    if (!index) return;

    let frame = 0;
    let drift = 0;

    const write = () => {
      frame = 0;
      index.style.transform = drift ? `translateY(${drift.toFixed(1)}px)` : "";
    };

    const onScroll = () => {
      // No layout reads here; the frame only writes a clamped transform.
      drift = Math.min(Math.max(window.scrollY * 0.04, 0), 6);
      if (!frame) frame = window.requestAnimationFrame(write);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
      index.style.transform = "";
    };
  }, []);

  useEffect(() => {
    const onPageShow = (event: PageTransitionEvent) => {
      if (event.persisted) document.documentElement.removeAttribute("data-intro");
    };

    window.addEventListener("pageshow", onPageShow);
    return () => window.removeEventListener("pageshow", onPageShow);
  }, []);

  return (
    <div className="scroll-progress" aria-hidden="true">
      <div ref={barRef} className="scroll-progress-bar" />
    </div>
  );
}
