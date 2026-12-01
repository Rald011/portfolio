"use client";

import { type ReactNode, useEffect, useRef } from "react";

const clamp = (value: number) => Math.max(-6, Math.min(6, value));

export default function Magnetic({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!fine.matches || reduce.matches) return;

    let frame = 0;
    let next = { x: 0, y: 0 };

    const apply = () => {
      frame = 0;
      element.style.transform = `translate(${next.x}px, ${next.y}px)`;
    };

    const onMove = (event: PointerEvent) => {
      const rect = element.getBoundingClientRect();
      next = {
        x: clamp((event.clientX - (rect.left + rect.width / 2)) * 0.25),
        y: clamp((event.clientY - (rect.top + rect.height / 2)) * 0.25),
      };
      element.style.transition = "none";
      if (!frame) frame = window.requestAnimationFrame(apply);
    };

    const onLeave = () => {
      if (frame) window.cancelAnimationFrame(frame);
      frame = 0;
      element.style.transition = "";
      element.style.transform = "";
    };

    element.addEventListener("pointermove", onMove);
    element.addEventListener("pointerleave", onLeave);

    return () => {
      element.removeEventListener("pointermove", onMove);
      element.removeEventListener("pointerleave", onLeave);
      if (frame) window.cancelAnimationFrame(frame);
      element.style.transform = "";
      element.style.transition = "";
    };
  }, []);

  return (
    <span ref={ref} className="magnetic">
      {children}
    </span>
  );
}
