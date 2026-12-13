"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";

type RevealVariant = "rise" | "fade" | "mask" | "plain";

type RevealProps = {
  children: ReactNode;
  delay?: number;
  className?: string;
  variant?: RevealVariant;
};

const callbacks = new Map<Element, () => void>();
let observer: IntersectionObserver | null = null;

const getObserver = () => {
  if (observer) return observer;

  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const callback = callbacks.get(entry.target);
        if (!callback) return;
        callbacks.delete(entry.target);
        observer?.unobserve(entry.target);
        callback();
      });
    },
    { threshold: 0, rootMargin: "0px 0px -12% 0px" },
  );

  return observer;
};

export default function Reveal({
  children,
  delay = 0,
  className,
  variant = "rise",
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(
    () => typeof window !== "undefined" && !("IntersectionObserver" in window),
  );

  useEffect(() => {
    const element = ref.current;
    if (!element || !("IntersectionObserver" in window)) return;

    const shared = getObserver();
    callbacks.set(element, () => setVisible(true));
    shared.observe(element);

    return () => {
      callbacks.delete(element);
      shared.unobserve(element);
    };
  }, []);

  const classes = [
    "reveal",
    `reveal-${variant}`,
    visible ? "is-visible" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      ref={ref}
      className={classes}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}
