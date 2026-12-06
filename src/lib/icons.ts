import fs from "node:fs";
import path from "node:path";

/** Icons named in components rather than in src/content JSON. */
const COMPONENT_ICONS = ["close", "dark_mode", "light_mode", "menu"];

const ICON_NAME = /^[a-z0-9_]+$/;

function collectIcons(value: unknown, out: Set<string>) {
  if (Array.isArray(value)) {
    for (const v of value) collectIcons(v, out);
  } else if (value && typeof value === "object") {
    for (const [key, v] of Object.entries(value)) {
      if (key === "icon" && typeof v === "string" && ICON_NAME.test(v)) out.add(v);
      else collectIcons(v, out);
    }
  }
}

function contentFiles(dir: string): string[] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    if (e.name.startsWith(".")) return [];
    const full = path.join(dir, e.name);
    if (e.isDirectory()) return contentFiles(full);
    return e.name.endsWith(".json") ? [full] : [];
  });
}

/**
 * Material Symbols stylesheet limited to the icons the site uses. The full
 * variable font is over 1 MB; the subset is about 30 KB. Google Fonts needs
 * icon_names sorted alphabetically. Runs at build time (static export).
 */
export function materialSymbolsHref() {
  const icons = new Set(COMPONENT_ICONS);
  for (const file of contentFiles(path.join(process.cwd(), "src/content"))) {
    collectIcons(JSON.parse(fs.readFileSync(file, "utf8")), icons);
  }
  const names = [...icons].sort().join(",");
  return `https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&icon_names=${names}&display=block`;
}
