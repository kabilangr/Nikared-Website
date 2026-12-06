/**
 * Generates social share cards for the site's own pages: public/og/pages/<key>.png
 * (1200x630, used for Open Graph and Twitter). The key is the route path with
 * slashes turned into dashes ("services-edge-ai"; the home page is "home").
 * src/lib/metadata.ts picks a card up automatically when its file exists.
 *
 * Text comes from src/content (site.json, pages/*.json, services.json,
 * industries.json), so rerun this after changing a page's title or description.
 *
 * Run: node scripts/og-pages.mjs
 * Colors are literal hex values because the rasterizer cannot read CSS variables.
 */
import { mkdir, readFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const W = 1200;
const H = 630;
const C = { bg: "#131417", line: "#3a3c42", muted: "#a4a9b1", strong: "#f5f6f7", red: "#ff4433", blue: "#4c8dff" };
const MONO = "Menlo, 'SF Mono', Consolas, 'DejaVu Sans Mono', monospace";
const SANS = "'Helvetica Neue', Helvetica, Arial, 'DejaVu Sans', sans-serif";

const root = process.cwd();
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const json = async (p) => JSON.parse(await readFile(path.join(root, "src/content", p), "utf8"));

/** Greedy word wrap by character count. */
function wrap(s, max) {
  const lines = [];
  let cur = "";
  for (const w of s.split(" ")) {
    if (cur && (cur + " " + w).length > max) {
      lines.push(cur);
      cur = w;
    } else cur = cur ? `${cur} ${w}` : w;
  }
  if (cur) lines.push(cur);
  return lines;
}

/** First sentence of a description, trimmed to fit under the title. */
function lead(s, max = 130) {
  const first = s.split(/(?<=\.)\s/)[0].replace(/\.$/, "");
  if (first.length <= max) return first;
  const cut = first.slice(0, max);
  return cut.slice(0, cut.lastIndexOf(","));
}

function card({ label, title, subtitle }) {
  const titleLines = wrap(title, 24).slice(0, 3);
  const size = titleLines.length > 2 ? 60 : 68;
  const gap = size + 14;
  const top = 250 - ((titleLines.length - 1) * gap) / 2;
  const t = titleLines
    .map((l, i) => `<text x="80" y="${top + i * gap}" font-family="${SANS}" font-size="${size}" font-weight="700" fill="${C.strong}">${esc(l)}</text>`)
    .join("");
  const sub = wrap(subtitle, 52)
    .slice(0, 3)
    .map((l, i) => `<text x="80" y="${top + titleLines.length * gap - 20 + 36 + i * 38}" font-family="${SANS}" font-size="28" fill="${C.muted}">${esc(l)}</text>`)
    .join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
<defs>
  <pattern id="dots" width="30" height="30" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.2" fill="#ffffff" fill-opacity="0.07"/></pattern>
  <radialGradient id="gr"><stop offset="0" stop-color="${C.red}" stop-opacity="0.28"/><stop offset="1" stop-color="${C.red}" stop-opacity="0"/></radialGradient>
  <radialGradient id="gb"><stop offset="0" stop-color="${C.blue}" stop-opacity="0.22"/><stop offset="1" stop-color="${C.blue}" stop-opacity="0"/></radialGradient>
</defs>
<rect width="${W}" height="${H}" fill="${C.bg}"/>
<rect width="${W}" height="${H}" fill="url(#dots)"/>
<circle cx="1000" cy="130" r="420" fill="url(#gr)"/>
<circle cx="140" cy="600" r="420" fill="url(#gb)"/>
<rect x="60" y="58" width="36" height="3" rx="1.5" fill="${C.red}"/>
<text x="110" y="65" font-family="${MONO}" font-size="15" font-weight="700" letter-spacing="3" fill="${C.red}">${esc(label.toUpperCase())}</text>
${t}
${sub}
<text x="80" y="590" font-family="${MONO}" font-size="13" letter-spacing="3" fill="#6b7078">NIKA RED  |  NIKARED.COM</text>
</svg>`;
}

const site = await json("site.json");
const pages = {};
const add = (key, label, title, subtitle) => (pages[key] = { label, title, subtitle });

const home = await json("pages/home.json");
add("home", site.name, `${home.hero.title.text} ${home.hero.title.accent}`, site.tagline);
for (const name of ["about", "services", "products", "industries", "blog", "contact"]) {
  const { meta } = await json(`pages/${name}.json`);
  add(name, site.name, meta.seoTitle ?? meta.title, lead(meta.description));
}
for (const s of await json("services.json")) add(`services-${s.slug}`, "Services", s.seoTitle, lead(s.description));
for (const i of await json("industries.json")) add(`industries-${i.slug}`, "Industries", i.seoTitle, lead(i.description));

const outDir = path.join(root, "public", "og", "pages");
await mkdir(outDir, { recursive: true });
for (const [key, page] of Object.entries(pages)) {
  await sharp(Buffer.from(card(page))).png({ compressionLevel: 9 }).toFile(path.join(outDir, `${key}.png`));
  console.log("wrote", key);
}
