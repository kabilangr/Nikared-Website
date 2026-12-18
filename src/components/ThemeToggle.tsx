"use client";

import { useSyncExternalStore } from "react";
import { fill } from "@/lib/content/text";
import ui from "@/content/ui.json";

type Theme = "light" | "dark";

function readTheme(): Theme {
  return document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
}

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}

export default function ThemeToggle() {
  // The theme lives on <html data-theme>, set by the head script before React
  // runs. The server cannot know it, so its snapshot is null and the label
  // starts neutral; the icon is picked by CSS, so it is right from first paint.
  const theme = useSyncExternalStore<Theme | null>(subscribe, readTheme, () => null);

  const toggle = () => {
    const next: Theme = readTheme() === "light" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", next);
    window.localStorage.setItem("theme", next);
  };

  const label = theme
    ? fill(ui.themeToggle.label, { mode: theme === "light" ? ui.themeToggle.dark : ui.themeToggle.light })
    : ui.themeToggle.neutral;

  return (
    <button className="theme-toggle" onClick={toggle} aria-label={label}>
      <span aria-hidden="true" className="material-symbols-outlined theme-icon-to-light">light_mode</span>
      <span aria-hidden="true" className="material-symbols-outlined theme-icon-to-dark">dark_mode</span>
    </button>
  );
}
