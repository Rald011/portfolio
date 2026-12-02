"use client";

import { Moon, Sun } from "lucide-react";

export type Theme = "light" | "dark";

type ThemeToggleProps = {
  theme: Theme;
  onToggle: () => void;
};

export default function ThemeToggle({ theme, onToggle }: ThemeToggleProps) {
  const next = theme === "dark" ? "light" : "dark";

  return (
    <button
      type="button"
      className="icon-btn"
      onClick={onToggle}
      aria-label={`Switch to ${next} theme`}
      title={`Switch to ${next} theme`}
    >
      <span className="theme-icon-swap" aria-hidden="true">
        <Sun className="theme-icon theme-icon-sun" size={18} />
        <Moon className="theme-icon theme-icon-moon" size={18} />
      </span>
    </button>
  );
}
