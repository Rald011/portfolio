"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Menu, X } from "lucide-react";
import ThemeToggle, { type Theme } from "@/components/ThemeToggle";
import Magnetic from "@/components/Magnetic";
import { profile } from "@/data/profile";

const subscribeToTheme = (onChange: () => void) => {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });
  return () => observer.disconnect();
};

const getThemeSnapshot = (): Theme =>
  document.documentElement.getAttribute("data-theme") === "dark"
    ? "dark"
    : "light";

const getServerThemeSnapshot = (): Theme => "light";

const sectionLinks = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const theme = useSyncExternalStore(
    subscribeToTheme,
    getThemeSnapshot,
    getServerThemeSnapshot,
  );
  const toggleRef = useRef<HTMLButtonElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);
  const mobileRef = useRef<HTMLDivElement>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  useEffect(() => {
    if (mobileRef.current) mobileRef.current.inert = !open;
  }, [open]);

  useEffect(() => {
    const sections = sectionLinks
      .map((link) => document.querySelector(link.href))
      .filter((section): section is Element => section !== null);

    if (!sections.length || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
        if (!visible.length) return;
        visible.sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        setActive(`#${visible[0].target.id}`);
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const indicator = indicatorRef.current;
    if (!indicator) return;

    const update = () => {
      const link = active ? linkRefs.current[active] : null;
      if (!link) {
        indicator.style.opacity = "0";
        return;
      }
      indicator.style.opacity = "1";
      indicator.style.transform = `translateX(${link.offsetLeft}px) scaleX(${link.offsetWidth})`;
    };

    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [active]);

  useEffect(() => {
    if (!open) return;

    const drawer = mobileRef.current;
    const toggle = toggleRef.current;
    if (!drawer) return;

    const focusables = () =>
      [
        toggle,
        ...drawer.querySelectorAll<HTMLElement>("a[href], button:not([disabled])"),
      ].filter((item): item is HTMLElement => item !== null);

    focusables()[1]?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggle?.focus();
        return;
      }
      if (event.key !== "Tab") return;

      const items = focusables();
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const onChange = () => {
      if (!mq.matches) return;
      setOpen(false);
      const active = document.activeElement;
      if (
        (toggleRef.current && active === toggleRef.current) ||
        (mobileRef.current?.contains(active) ?? false)
      ) {
        document.querySelector<HTMLElement>(".brand")?.focus();
      }
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const close = (target?: string) => {
    setOpen(false);
    if (target) {
      document
        .querySelector<HTMLElement>(target)
        ?.focus({ preventScroll: true });
    }
  };

  const toggleTheme = () => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    const commit = () => {
      document.documentElement.setAttribute("data-theme", next);
      try {
        localStorage.setItem("theme", next);
      } catch {
        /* storage unavailable */
      }
    };
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (!reduceMotion && document.startViewTransition) {
      document.startViewTransition(commit);
    } else {
      commit();
    }
  };

  return (
    <header className="nav">
      <nav className="container nav-inner" aria-label="Primary">
        <a href="#top" className="brand" onClick={() => close()}>
          <span className="brand-mark" aria-hidden="true">
            JP
          </span>
          <span>{profile.shortName}</span>
        </a>

        <div className="nav-links">
          {sectionLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              ref={(node) => {
                linkRefs.current[link.href] = node;
              }}
              className={`nav-link${active === link.href ? " is-active" : ""}`}
              aria-current={active === link.href ? "location" : undefined}
            >
              {link.label}
            </a>
          ))}
          <a
            href={profile.resume}
            className="nav-link"
            target="_blank"
            rel="noreferrer noopener"
          >
            Resume
            <span className="sr-only"> (PDF, opens in a new tab)</span>
          </a>
          <span
            ref={indicatorRef}
            className="nav-indicator"
            aria-hidden="true"
          />
        </div>

        <div className="nav-actions">
          <Magnetic>
            <a
              href="#contact"
              className="btn btn-primary nav-cta"
            >
              Let&apos;s talk
            </a>
          </Magnetic>
          <span className="nav-theme">
            <ThemeToggle theme={theme} onToggle={toggleTheme} />
          </span>
          <button
            ref={toggleRef}
            type="button"
            className="icon-btn nav-toggle"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? (
              <X size={20} aria-hidden="true" />
            ) : (
              <Menu size={20} aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      <div
        id="mobile-menu"
        ref={mobileRef}
        className={`nav-mobile${open ? " is-open" : ""}`}
        aria-hidden={!open}
      >
        <nav className="container nav-mobile-inner" aria-label="Mobile">
          {sectionLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="nav-mobile-link"
              aria-current={active === link.href ? "location" : undefined}
              onClick={() => close(link.href)}
            >
              {link.label}
            </a>
          ))}
          <a
            href={profile.resume}
            className="nav-mobile-link"
            target="_blank"
            rel="noreferrer noopener"
            onClick={() => close()}
          >
            Resume (PDF)
          </a>
          <div className="nav-mobile-foot">
            <ThemeToggle theme={theme} onToggle={toggleTheme} />
            <a href="#contact" className="btn btn-primary" onClick={() => close("#contact")}>
              Let&apos;s talk
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
