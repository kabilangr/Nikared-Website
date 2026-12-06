"use client";

import { useState } from "react";
import { fill } from "@/lib/content/text";
import ui from "@/content/ui.json";

function readTheme(): "light" | "dark" {
  if (typeof document === "undefined") return "dark";
  return document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
}

export default function ThemeToggle() {
  const [theme, setTheme] = useState<"light" | "dark">(readTheme);

  const toggle = () => {
    const next = theme === "light" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", next);
    window.localStorage.setItem("theme", next);
    setTheme(next);
  };

  return (
    <button
      className="theme-toggle"
      onClick={toggle}
      aria-label={fill(ui.themeToggle.label, { mode: theme === "light" ? ui.themeToggle.dark : ui.themeToggle.light })}
      suppressHydrationWarning
    >
      <span aria-hidden="true" className="material-symbols-outlined" style={{ fontSize: "1.25rem" }} suppressHydrationWarning>
        {theme === "light" ? "dark_mode" : "light_mode"}
      </span>
    </button>
  );
}
