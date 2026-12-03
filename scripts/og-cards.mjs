/**
 * Generates social share cards for products: public/og/products/<slug>.png
 * (1200x630, used for Open Graph and Twitter). Text and images come from
 * src/content/products.json, so rerun this after changing a product's name,
 * tagline, logo, or hero image.
 *
 * Run: node scripts/og-cards.mjs
 * Colors are literal hex values because the rasterizer cannot read CSS variables.
 */
import { mkdir, readFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const W = 1200;
const H = 630;
const C = {
  bg: "#131417",
  panel: "#1b1c20",
  line: "#3a3c42",
  muted: "#a4a9b1",
  strong: "#f5f6f7",
  red: "#ff4433",
  blue: "#4c8dff",
};
const MONO = "Menlo, 'SF Mono', Consolas, 'DejaVu Sans Mono', monospace";
const SANS = "'Helvetica Neue', Helvetica, Arial, 'DejaVu Sans', sans-serif";
const TAMIL = "'Tamil Sangam MN', 'Noto Sans Tamil', 'Latha', sans-serif";

const root = process.cwd();
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const MIME = { ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".svg": "image/svg+xml" };

async function dataUri(publicPath) {
  const buf = await readFile(path.join(root, "public", publicPath));
  return `data:${MIME[path.extname(publicPath)]};base64,${buf.toString("base64")}`;
}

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

async function visual(p) {
  const hero = p.hero;
  if (!hero) return "";
  const href = await dataUri(hero.src);
  if (hero.kind === "phone") {
    const h = 500;
    const w = Math.round((h * hero.width) / hero.height);
    const x = 1110 - w;
    const y = 74;
    return `<clipPath id="screen"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="28"/></clipPath>
<rect x="${x - 10}" y="${y - 10}" width="${w + 20}" height="${h + 20}" rx="36" fill="${C.panel}" stroke="${C.strong}" stroke-opacity="0.85" stroke-width="3"/>
<image href="${href}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice" clip-path="url(#screen)"/>`;
  }
  const w = 520;
  const h = Math.round((w * hero.height) / hero.width);
  const x = 1120 - w;
  const y = Math.round((H - h) / 2);
  return `<clipPath id="art"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="20"/></clipPath>
<rect x="${x - 2}" y="${y - 2}" width="${w + 4}" height="${h + 4}" rx="22" fill="none" stroke="${C.line}" stroke-width="2"/>
<image href="${href}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice" clip-path="url(#art)"/>`;
}

async function card(p, soonLabel) {
  const icon = await dataUri(p.logo);
  const tagline = wrap(p.tagline, 30)
    .map((l, i) => `<text x="80" y="${430 + i * 42}" font-family="${SANS}" font-size="32" fill="${C.muted}">${esc(l)}</text>`)
    .join("");
  const soon =
    p.status === "coming-soon"
      ? `<rect x="80" y="${430 + wrap(p.tagline, 30).length * 42}" width="${soonLabel.length * 11 + 40}" height="40" rx="20" fill="${C.red}" fill-opacity="0.14" stroke="${C.red}" stroke-width="2"/>
<text x="100" y="${456 + wrap(p.tagline, 30).length * 42}" font-family="${MONO}" font-size="15" font-weight="700" letter-spacing="2" fill="${C.red}">${esc(soonLabel)}</text>`
      : "";
  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
<defs>
  <pattern id="dots" width="30" height="30" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.2" fill="#ffffff" fill-opacity="0.07"/></pattern>
  <radialGradient id="gr"><stop offset="0" stop-color="${C.red}" stop-opacity="0.28"/><stop offset="1" stop-color="${C.red}" stop-opacity="0"/></radialGradient>
  <radialGradient id="gb"><stop offset="0" stop-color="${C.blue}" stop-opacity="0.22"/><stop offset="1" stop-color="${C.blue}" stop-opacity="0"/></radialGradient>
  <clipPath id="icon"><rect x="80" y="150" width="104" height="104" rx="24"/></clipPath>
</defs>
<rect width="${W}" height="${H}" fill="${C.bg}"/>
<rect width="${W}" height="${H}" fill="url(#dots)"/>
<circle cx="900" cy="330" r="420" fill="url(#gr)"/>
<circle cx="160" cy="560" r="420" fill="url(#gb)"/>
<rect x="60" y="58" width="36" height="3" rx="1.5" fill="${C.red}"/>
<text x="110" y="65" font-family="${MONO}" font-size="15" font-weight="700" letter-spacing="3" fill="${C.red}">${esc(p.category.toUpperCase())}</text>
<image href="${icon}" x="80" y="150" width="104" height="104" clip-path="url(#icon)"/>
<text x="80" y="340" font-family="${SANS}" font-size="76" font-weight="700" fill="${C.strong}">${esc(p.name)}</text>
<text x="82" y="380" font-family="${TAMIL}" font-size="26" fill="${C.muted}">${esc(p.nativeName)}</text>
${tagline}
${soon}
${await visual(p)}
<text x="80" y="590" font-family="${MONO}" font-size="13" letter-spacing="3" fill="#6b7078">NIKARED.COM</text>
</svg>`;
}

const products = JSON.parse(await readFile(path.join(root, "src/content/products.json"), "utf8"));
const ui = JSON.parse(await readFile(path.join(root, "src/content/ui.json"), "utf8"));
const soonLabel = String(ui.product.comingSoon).toUpperCase();
const outDir = path.join(root, "public", "og", "products");
await mkdir(outDir, { recursive: true });
for (const p of products) {
  const svg = await card(p, soonLabel);
  await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile(path.join(outDir, `${p.slug}.png`));
  console.log("wrote", p.slug);
}
