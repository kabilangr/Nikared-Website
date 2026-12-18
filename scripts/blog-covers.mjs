/**
 * Generates blog cover art: public/blog/covers/<slug>.svg (shown on the site)
 * and <slug>.png (1200x630, used for Open Graph, Twitter, and JSON-LD).
 *
 * Run: node scripts/blog-covers.mjs
 *
 * Each category has its own visual style, all on the brand's red and blue:
 *   Edge AI              poster     one big figure from the post, one flat graphic
 *   Industrial, XR       isometric  filled blocks on a light floor
 *   Product Engineering  phone      the product's own screen on signal blue
 *   Websites             browser    a browser window and what it serves
 *   Digital Branding     flat       a flat graphic poster on red
 *   Digital Marketing    collage    paper cut-outs on warm paper
 *
 * Text is drawn as outlines from the site's own fonts (scripts/fonts), so the
 * SVGs look the same in every browser, even loaded through <img>, and the
 * rasterizer needs no installed fonts. Colors are literal hex values for the
 * same reason. Every figure on a cover must come from its post.
 */
import { mkdir, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const require = createRequire(import.meta.url);
const opentype = require("opentype.js");

const W = 1200;
const H = 630;

const C = {
  night: "#131417",
  nightLow: "#1b1c20",
  nightRaised: "#222327",
  nightLine: "#3a3c42",
  ash: "#a4a9b1",
  ashStrong: "#f5f6f7",
  paper: "#ffffff",
  paperLow: "#f4f5f6",
  paperHigh: "#ecedf0",
  ink: "#14161a",
  inkMuted: "#565b63",
  red: "#ff4433",
  ember: "#d62b1e",
  emberDeep: "#a32116",
  blue: "#4c8dff",
  blueDeep: "#1d4ed8",
  blueNight: "#16307a",
  cream: "#f3ede4",
  creamDeep: "#e6dccd",
};

/* ---------- type: text as outlines ---------- */
const fontDir = path.join(path.dirname(fileURLToPath(import.meta.url)), "fonts");
const FONTS = Object.fromEntries(
  ["Fraunces-SemiBold", "Fraunces-SemiBoldItalic", "Inter-Regular", "Inter-Medium", "Inter-SemiBold", "Inter-Bold"].map((n) => [
    n,
    opentype.loadSync(path.join(fontDir, `${n}.ttf`)),
  ]),
);

/** Width of a string at a size, including extra letter spacing. */
function measure(s, { font = "Inter-SemiBold", size = 16, tracking = 0 } = {}) {
  const f = FONTS[font];
  return f.getAdvanceWidth(s, size) + tracking * Math.max(0, [...s].length - 1);
}

/** One line of text as a filled path. anchor: start | middle | end. */
function t(s, x, y, { font = "Inter-SemiBold", size = 16, fill = C.ink, anchor = "start", tracking = 0, opacity = 1 } = {}) {
  const f = FONTS[font];
  const w = measure(s, { font, size, tracking });
  let cx = anchor === "middle" ? x - w / 2 : anchor === "end" ? x - w : x;
  let d;
  if (!tracking) {
    d = f.getPath(s, cx, y, size).toPathData(1);
  } else {
    // Tracked labels are set glyph by glyph; kerning matters little at this spacing.
    d = [...s]
      .map((ch) => {
        const p = f.getPath(ch, cx, y, size).toPathData(1);
        cx += f.getAdvanceWidth(ch, size) + tracking;
        return p;
      })
      .join("");
  }
  return `<path d="${d}" fill="${fill}"${opacity < 1 ? ` fill-opacity="${opacity}"` : ""}/>`;
}

/** Several lines, top line baseline at y. */
function lines(arr, x, y, opts = {}) {
  const lh = opts.lineHeight ?? (opts.size ?? 16) * 1.15;
  return arr.map((s, i) => t(s, x, y + i * lh, opts)).join("\n");
}

/** Category label and site mark, in each style's own colors. */
function chrome({ label, labelFill, markFill, dot = C.red, x = 64, y = 74, markLeft = false }) {
  return `<circle cx="${x + 5}" cy="${y - 5}" r="5" fill="${dot}"/>
${t(label.toUpperCase(), x + 20, y, { size: 15, fill: labelFill, tracking: 2.2 })}
${markLeft ? t("nikared.com", x, H - 52, { font: "Inter-Medium", size: 15, fill: markFill }) : t("nikared.com", W - 64, H - 52, { font: "Inter-Medium", size: 15, fill: markFill, anchor: "end" })}`;
}

const svg = (bg, body) => `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
<rect width="${W}" height="${H}" fill="${bg}"/>
${body}
</svg>`;

/* ---------- isometric helpers ---------- */
const COS = Math.cos(Math.PI / 6);
const SIN = Math.sin(Math.PI / 6);
function isoPt(ox, oy, u, x, y, z) {
  return [ox + (x - y) * COS * u, oy + (x + y) * SIN * u - z * u];
}
/** A filled box at grid (x, y, z) sized (w, d, h), drawn as top, left, right faces. */
function isoBox(o, { x, y, z = 0, w, d, h, top, left, right, stroke = "none", sw = 0 }) {
  const P = (a, b, c) => isoPt(o.x, o.y, o.u, a, b, c).map((n) => n.toFixed(1)).join(" ");
  const poly = (pts, fill) => `<path d="M${pts.join("L")}Z" fill="${fill}"${stroke !== "none" ? ` stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"` : ""}/>`;
  return [
    poly([P(x, y + d, z), P(x + w, y + d, z), P(x + w, y + d, z + h), P(x, y + d, z + h)], left),
    poly([P(x + w, y, z), P(x + w, y + d, z), P(x + w, y + d, z + h), P(x + w, y, z + h)], right),
    poly([P(x, y, z + h), P(x + w, y, z + h), P(x + w, y + d, z + h), P(x, y + d, z + h)], top),
  ].join("\n");
}
function isoFloor(o, { x, y, w, d, fill, grid }) {
  const P = (a, b) => isoPt(o.x, o.y, o.u, a, b, 0).map((n) => n.toFixed(1)).join(" ");
  let s = `<path d="M${P(x, y)}L${P(x + w, y)}L${P(x + w, y + d)}L${P(x, y + d)}Z" fill="${fill}"/>`;
  if (grid) {
    for (let i = 1; i < w; i++) s += `<path d="M${P(x + i, y)}L${P(x + i, y + d)}" stroke="${grid}" stroke-width="1"/>`;
    for (let j = 1; j < d; j++) s += `<path d="M${P(x, y + j)}L${P(x + w, y + j)}" stroke="${grid}" stroke-width="1"/>`;
  }
  return s;
}

/* ---------- device helpers ---------- */
function phone(x, y, w, h, screen, { body = C.ink, screenFill = C.paper } = {}) {
  const r = w * 0.14;
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${body}"/>
<rect x="${x + 9}" y="${y + 9}" width="${w - 18}" height="${h - 18}" rx="${r - 8}" fill="${screenFill}"/>
<rect x="${x + w / 2 - 34}" y="${y + 20}" width="68" height="18" rx="9" fill="${body}"/>
${screen(x + 9, y + 9, w - 18, h - 18)}`;
}

function lockIcon(cx, cy, s, color, fillOpacity = 0.14) {
  return `<rect x="${cx - s / 2}" y="${cy - s * 0.1}" width="${s}" height="${s * 0.8}" rx="${s * 0.14}" fill="${color}" fill-opacity="${fillOpacity}" stroke="${color}" stroke-width="3"/>
<path d="M${cx - s * 0.28} ${cy - s * 0.1}V${cy - s * 0.32}A${s * 0.28} ${s * 0.28} 0 0 1 ${cx + s * 0.28} ${cy - s * 0.32}V${cy - s * 0.1}" fill="none" stroke="${color}" stroke-width="3"/>
<circle cx="${cx}" cy="${cy + s * 0.27}" r="${s * 0.08}" fill="${color}"/>`;
}

/* ===================================================================== */
/* Edge AI: poster. Dark ground, one big figure, one flat graphic.        */
/* ===================================================================== */
function poster({ label, figure, figureSize = 168, accent, sub, art }) {
  return svg(
    C.night,
    `${art}
${chrome({ label, labelFill: C.ash, markFill: "#6b7078" })}
${t(figure, 64, 300, { font: "Fraunces-SemiBold", size: figureSize, fill: C.ashStrong })}
${t(accent, 66, 382, { font: "Fraunces-SemiBoldItalic", size: 56, fill: C.red })}
${lines(sub, 66, 448, { font: "Inter-Regular", size: 22, fill: C.ash, lineHeight: 32 })}`,
  );
}

const covers = {};

covers["edge-ai-vs-cloud-ai-for-quality-control"] = () => {
  // 2 m/s belt, reject gate 40 cm downstream: 200 ms from capture to actuation.
  const belt = 330;
  const parts = [0, 1, 2]
    .map((i) => {
      const x = 760 + i * 92;
      const bad = i === 1;
      return `<rect x="${x}" y="${belt - 58}" width="58" height="58" rx="8" fill="${bad ? C.red : C.nightLine}"/>`;
    })
    .join("");
  return poster({
    label: "Edge AI",
    figure: "200 ms",
    accent: "to see, decide, reject.",
    sub: ["At 2 m/s with the reject gate 40 cm away,", "the decision has to happen on the line."],
    art: `<rect x="700" y="${belt}" width="460" height="22" rx="11" fill="${C.nightRaised}"/>
<circle cx="722" cy="${belt + 11}" r="6" fill="${C.nightLine}"/><circle cx="1138" cy="${belt + 11}" r="6" fill="${C.nightLine}"/>
${parts}
<path d="M852 ${belt - 210}L812 ${belt - 70}H952L912 ${belt - 210}Z" fill="${C.blue}" fill-opacity="0.18"/>
<rect x="842" y="${belt - 250}" width="80" height="44" rx="10" fill="${C.blue}"/>
<circle cx="882" cy="${belt - 228}" r="11" fill="${C.night}"/>
<path d="M882 ${belt + 22}V${belt + 92}H1040V${belt + 40}" fill="none" stroke="${C.ash}" stroke-width="2" stroke-dasharray="2 8" stroke-linecap="round"/>
${t("40 cm", 961, belt + 128, { font: "Inter-Medium", size: 18, fill: C.ash, anchor: "middle" })}
<rect x="1026" y="${belt - 92}" width="28" height="92" rx="6" fill="${C.red}" transform="rotate(-24 1040 ${belt})"/>`,
  });
};

covers["predictive-maintenance-where-to-start"] = () => {
  // A learned baseline band; the signal leaves it and an anomaly is flagged.
  const pts = [];
  for (let i = 0; i <= 120; i++) {
    const x = 640 + i * 4.3;
    const grow = i > 78 ? (i - 78) * 1.9 : 0;
    const y = 300 + Math.sin(i * 0.9) * (18 + grow) + Math.sin(i * 2.3) * 6;
    pts.push(`${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  return poster({
    label: "Edge AI",
    figure: "Baseline",
    figureSize: 132,
    accent: "before prediction.",
    sub: ["Learn what normal looks like first, then", "flag the machine when it drifts from it."],
    art: `<rect x="630" y="268" width="530" height="64" rx="32" fill="${C.blue}" fill-opacity="0.16"/>
${t("normal", 650, 258, { font: "Inter-Medium", size: 17, fill: C.blue })}
<path d="M${pts.join("L")}" fill="none" stroke="${C.ashStrong}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="1112" cy="214" r="34" fill="${C.red}"/>
<path d="M1112 196V218M1112 228V230" stroke="${C.night}" stroke-width="6" stroke-linecap="round"/>
<rect x="760" y="420" width="150" height="110" rx="20" fill="${C.nightRaised}"/>
<circle cx="835" cy="475" r="34" fill="none" stroke="${C.nightLine}" stroke-width="8"/>
<circle cx="835" cy="475" r="10" fill="${C.ash}"/>
<rect x="900" y="452" width="34" height="46" rx="8" fill="${C.blue}"/>`,
  });
};

covers["quantizing-models-for-industrial-edge-hardware"] = () => {
  // FP32 to INT8: roughly a quarter of the size.
  const fine = [];
  for (let r = 0; r < 8; r++)
    for (let c = 0; c < 8; c++) {
      const v = (Math.sin(r * 1.7 + c * 0.9) + 1) / 2;
      fine.push(`<rect x="${650 + c * 30}" y="${170 + r * 30}" width="26" height="26" rx="4" fill="${C.blue}" fill-opacity="${(0.15 + v * 0.75).toFixed(2)}"/>`);
    }
  const coarse = [];
  for (let r = 0; r < 4; r++)
    for (let c = 0; c < 4; c++) {
      const v = (Math.sin(r * 3.4 + c * 1.8) + 1) / 2;
      const level = [0.25, 0.5, 0.75, 1][Math.round(v * 3)];
      coarse.push(`<rect x="${1000 + c * 30}" y="${230 + r * 30}" width="26" height="26" rx="4" fill="${C.red}" fill-opacity="${level}"/>`);
    }
  return poster({
    label: "Edge AI",
    figure: "¼",
    figureSize: 200,
    accent: "the size, same job.",
    sub: ["An INT8 model is roughly a quarter of its", "FP32 version, and can run several times faster."],
    art: `${fine.join("")}
${t("FP32", 650, 440, { font: "Inter-SemiBold", size: 18, fill: C.ash, tracking: 1.5 })}
<path d="M915 290H975" stroke="${C.ash}" stroke-width="3" stroke-linecap="round"/><path d="M965 280L977 290L965 300" fill="none" stroke="${C.ash}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
${coarse.join("")}
${t("INT8", 1000, 380, { font: "Inter-SemiBold", size: 18, fill: C.red, tracking: 1.5 })}`,
  });
};

covers["ari-voice-assistant-os-for-raspberry-pi"] = () =>
  poster({
    label: "Edge AI · Research",
    figure: "Pi 5",
    accent: "what you say stays home.",
    sub: ["Ari is our research into a voice assistant", "that does its work on the device itself."],
    art: `<rect x="840" y="170" width="300" height="200" rx="18" fill="${C.blueDeep}"/>
<rect x="890" y="216" width="86" height="86" rx="8" fill="${C.night}"/>
<rect x="1004" y="216" width="96" height="40" rx="6" fill="${C.blue}"/>
<rect x="1004" y="270" width="96" height="32" rx="6" fill="${C.blue}" fill-opacity="0.5"/>
${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => `<circle cx="${870 + i * 26}" cy="190" r="5" fill="${C.ashStrong}" fill-opacity="0.6"/>`).join("")}
${[0, 1, 2].map((i) => `<path d="M${800 - i * 30} ${226 - i * 20}A${70 + i * 40} ${70 + i * 40} 0 0 1 ${800 - i * 30} ${306 + i * 20}" fill="none" stroke="${C.red}" stroke-width="6" stroke-linecap="round" stroke-opacity="${1 - i * 0.28}"/>`).join("")}
${lockIcon(1100, 450, 64, C.red)}`,
  });

/* ===================================================================== */
/* Industrial Software and XR: isometric. Light floor, filled blocks.     */
/* ===================================================================== */
const ISO = { top: "#ffffff", left: "#d9dce1", right: "#c6cad1" };
const ISO_RED = { top: "#ff6a5c", left: C.ember, right: C.emberDeep };
const ISO_BLUE = { top: "#7eaeff", left: C.blueDeep, right: "#1840b0" };

function isoCover({ label, title, accent, sub, scene }) {
  return svg(
    C.paperLow,
    `${scene}
${chrome({ label, labelFill: C.inkMuted, markFill: C.inkMuted })}
${lines(title, 64, 160, { font: "Fraunces-SemiBold", size: 56, fill: C.ink, lineHeight: 62 })}
${t(accent, 66, 160 + title.length * 62, { font: "Fraunces-SemiBoldItalic", size: 56, fill: C.ember })}
${lines(sub, 66, 236 + title.length * 62, { font: "Inter-Regular", size: 21, fill: C.inkMuted, lineHeight: 31 })}`,
  );
}

covers["modernizing-legacy-scada-without-downtime"] = () => {
  // Strangler pattern: functions move one at a time from the legacy stack to the new platform.
  const o = { x: 790, y: 220, u: 34 };
  const legacy = ["Control", "Setpoints"];
  const moved = ["Alarms", "Trends", "Reports"];
  let s = isoFloor(o, { x: -1, y: -1, w: 10, d: 10, fill: C.paperHigh, grid: "#dfe2e6" });
  // Legacy stack (grey), then migrated blocks (blue), then the one in flight (red).
  s += isoBox(o, { x: 0, y: 5, z: 0, w: 3, d: 3, h: 1.2, ...ISO });
  s += isoBox(o, { x: 0, y: 5, z: 1.2, w: 3, d: 3, h: 1.2, ...ISO });
  s += isoBox(o, { x: 5, y: 0, z: 0, w: 3, d: 3, h: 1, ...ISO_BLUE });
  s += isoBox(o, { x: 5, y: 0, z: 1, w: 3, d: 3, h: 1, ...ISO_BLUE });
  s += isoBox(o, { x: 5, y: 0, z: 2, w: 3, d: 3, h: 1, ...ISO_BLUE });
  s += isoBox(o, { x: 1.2, y: 1.4, z: 2.6, w: 2.4, d: 2.4, h: 0.9, ...ISO_RED });
  const [lx, ly] = isoPt(o.x, o.y, o.u, 0, 8, 2.4);
  const [nx, ny] = isoPt(o.x, o.y, o.u, 8, 0, 2);
  const [fx, fy] = isoPt(o.x, o.y, o.u, 3.6, 1.4, 3.5);
  s += t("Legacy SCADA", lx - 10, ly + 120, { font: "Inter-SemiBold", size: 17, fill: C.inkMuted, anchor: "end" });
  s += lines(legacy, lx - 10, ly + 146, { font: "Inter-Regular", size: 16, fill: C.inkMuted, anchor: "end", lineHeight: 22 });
  s += t("New platform", nx + 20, ny - 10, { font: "Inter-SemiBold", size: 17, fill: C.blueDeep });
  s += lines(moved, nx + 20, ny + 16, { font: "Inter-Regular", size: 16, fill: C.inkMuted, lineHeight: 22 });
  s += t("Overview, moving now", fx + 14, fy - 18, { font: "Inter-SemiBold", size: 16, fill: C.ember });
  return isoCover({
    label: "Industrial Software",
    title: ["Modernize SCADA"],
    accent: "one function at a time.",
    sub: ["Mirror read-only first, move each function", "across, and keep production running."],
    scene: s,
  });
};

covers["scoping-a-digital-twin"] = () => {
  // A plant floor in grey; only the pump that drives the decision is live.
  const o = { x: 900, y: 200, u: 30 };
  let s = isoFloor(o, { x: 0, y: 0, w: 11, d: 11, fill: C.paperHigh, grid: "#dfe2e6" });
  s += isoBox(o, { x: 1, y: 1, w: 3, d: 2, h: 2.2, ...ISO });
  s += isoBox(o, { x: 6, y: 1, w: 3, d: 3, h: 1.6, ...ISO });
  s += isoBox(o, { x: 1, y: 5, w: 1, d: 5, h: 0.6, ...ISO });
  s += isoBox(o, { x: 7, y: 6, w: 2, d: 3, h: 2.8, ...ISO });
  s += isoBox(o, { x: 4, y: 6, w: 2, d: 2, h: 1.4, ...ISO_RED });
  const [px, py] = isoPt(o.x, o.y, o.u, 5, 7, 1.4);
  s += `<path d="M${px} ${py}V${py - 120}" stroke="${C.ember}" stroke-width="2"/>
<circle cx="${px}" cy="${py}" r="5" fill="${C.ember}"/>
<rect x="${px - 10}" y="${py - 190}" width="190" height="70" rx="12" fill="${C.ink}"/>`;
  s += t("Pump 03", px + 8, py - 160, { font: "Inter-SemiBold", size: 17, fill: C.paper });
  s += t("vibration, live", px + 8, py - 136, { font: "Inter-Regular", size: 15, fill: "#ff8a7e" });
  return isoCover({
    label: "XR & Spatial",
    title: ["Scope the twin"],
    accent: "around one decision.",
    sub: ["Model what that decision needs, at the", "fidelity it needs, on live data."],
    scene: s,
  });
};

covers["ar-work-instructions-for-maintenance"] = () => {
  // A machine with one highlighted part and a floating AR step card beside it.
  const o = { x: 860, y: 250, u: 36 };
  let s = isoFloor(o, { x: 0, y: 0, w: 8, d: 8, fill: C.paperHigh, grid: "#dfe2e6" });
  s += isoBox(o, { x: 1, y: 2, w: 4, d: 4, h: 3, ...ISO });
  s += isoBox(o, { x: 2, y: 3, z: 3, w: 2, d: 2, h: 0.7, ...ISO });
  s += isoBox(o, { x: 3.6, y: 3.6, z: 3.7, w: 0.6, d: 0.6, h: 0.5, ...ISO_RED });
  const [bx, by] = isoPt(o.x, o.y, o.u, 3.9, 3.9, 4.2);
  s += `<circle cx="${bx}" cy="${by}" r="22" fill="none" stroke="${C.ember}" stroke-width="3" stroke-dasharray="4 6"/>
<path d="M${bx + 22} ${by - 6}L${bx + 96} ${by - 52}" stroke="${C.blueDeep}" stroke-width="2"/>
<g transform="translate(${bx + 96} ${by - 132})">
<rect width="230" height="118" rx="16" fill="${C.blueDeep}"/>
<rect x="16" y="86" width="198" height="8" rx="4" fill="#ffffff" fill-opacity="0.25"/>
<rect x="16" y="86" width="85" height="8" rx="4" fill="#ffffff"/>
</g>`;
  s += t("Step 3", bx + 112, by - 98, { font: "Inter-SemiBold", size: 16, fill: "#b3cfff" });
  s += t("Loosen this bolt", bx + 112, by - 70, { font: "Inter-SemiBold", size: 20, fill: C.paper });
  return isoCover({
    label: "XR & Spatial",
    title: ["AR instructions"],
    accent: "made for the floor.",
    sub: ["One procedure, anchored to the machine,", "usable with gloves, noise, and time pressure."],
    scene: s,
  });
};

/* ===================================================================== */
/* Product Engineering: phone. The product's own screen on signal blue.   */
/* ===================================================================== */
function phoneCover({ label, title, accent, sub, screen, extra = "" }) {
  return svg(
    C.blueDeep,
    `<circle cx="1010" cy="315" r="300" fill="${C.blue}" fill-opacity="0.35"/>
${extra}
${phone(880, 70, 250, 520, screen)}
${chrome({ label, labelFill: "#c9dbff", markFill: "#9dbcff", dot: C.red, markLeft: true })}
${lines(title, 64, 190, { font: "Fraunces-SemiBold", size: 60, fill: C.paper, lineHeight: 66 })}
${t(accent, 66, 190 + title.length * 66, { font: "Fraunces-SemiBoldItalic", size: 60, fill: "#ffb3aa" })}
${lines(sub, 66, 266 + title.length * 66, { font: "Inter-Regular", size: 21, fill: "#d6e3ff", lineHeight: 31 })}`,
  );
}

covers["on-device-llm-in-a-private-finance-app"] = () =>
  phoneCover({
    label: "Product Engineering",
    title: ["A language model"],
    accent: "that never leaves the phone.",
    sub: ["A narrow job, no arithmetic in the model,", "and a 256-bit key sealed by the hardware."],
    screen: (x, y, w) => {
      const bubble = (by, bw, mine, h = 44) =>
        `<rect x="${mine ? x + w - 16 - bw : x + 16}" y="${by}" width="${bw}" height="${h}" rx="16" fill="${mine ? C.blueDeep : C.paperHigh}"/>`;
      return `${t("Mathi", x + w / 2, y + 66, { font: "Inter-SemiBold", size: 17, fill: C.ink, anchor: "middle" })}
${t("on this phone", x + w / 2, y + 86, { font: "Inter-Regular", size: 12, fill: C.inkMuted, anchor: "middle" })}
${bubble(y + 112, 150, true)}${bubble(y + 168, 176, false, 66)}${bubble(y + 248, 120, true)}${bubble(y + 304, 170, false, 52)}
${lockIcon(x + w / 2, y + 420, 46, C.ember, 0.12)}
${t("256-bit key", x + w / 2, y + 470, { font: "Inter-SemiBold", size: 13, fill: C.ember, anchor: "middle" })}`;
    },
    extra: `<g transform="translate(760 120)"><path d="M0 40 H70 A20 20 0 0 0 68 2 A28 28 0 0 0 14 0 A20 20 0 0 0 0 40Z" fill="none" stroke="#c9dbff" stroke-width="3"/>
<path d="M10 -6L64 50" stroke="${C.red}" stroke-width="5" stroke-linecap="round"/></g>`,
  });

covers["payments-that-reconcile"] = () =>
  phoneCover({
    label: "Product Engineering",
    title: ["Payments that"],
    accent: "reconcile every day.",
    sub: ["Every webhook can arrive more than once.", "Record each payment once, then balance the desk."],
    screen: (x, y, w) => {
      const row = (ry, name, amount, dup = false) => `<rect x="${x + 14}" y="${ry}" width="${w - 28}" height="52" rx="12" fill="${dup ? "#fde8e6" : C.paperLow}"/>
${t(name, x + 28, ry + 32, { font: "Inter-SemiBold", size: 15, fill: dup ? C.ember : C.ink })}
${t(amount, x + w - 28, ry + 32, { font: "Inter-Medium", size: 15, fill: dup ? C.ember : C.inkMuted, anchor: "end" })}`;
      return `${t("Today", x + 24, y + 74, { font: "Fraunces-SemiBold", size: 26, fill: C.ink })}
${row(y + 100, "UPI", "Recorded")}
${row(y + 162, "UPI (retry)", "Ignored", true)}
${row(y + 224, "Card", "Recorded")}
${row(y + 286, "Cash", "Recorded")}
<rect x="${x + 14}" y="${y + 390}" width="${w - 28}" height="64" rx="14" fill="${C.ink}"/>
${t("Cash report", x + 30, y + 428, { font: "Inter-SemiBold", size: 15, fill: C.paper })}
${t("Balanced", x + w - 30, y + 428, { font: "Inter-SemiBold", size: 15, fill: "#7ee2a0", anchor: "end" })}`;
    },
  });

/* ===================================================================== */
/* Websites: browser. A window and what it serves.                        */
/* ===================================================================== */
covers["building-a-fast-search-friendly-company-website"] = () => {
  const bx = 640;
  const by = 120;
  const bw = 500;
  const bh = 380;
  return svg(
    C.paper,
    `<rect x="${bx + 24}" y="${by + 24}" width="${bw}" height="${bh}" rx="18" fill="${C.paperHigh}"/>
<rect x="${bx}" y="${by}" width="${bw}" height="${bh}" rx="18" fill="${C.night}"/>
<rect x="${bx}" y="${by}" width="${bw}" height="48" rx="18" fill="${C.nightRaised}"/><rect x="${bx}" y="${by + 30}" width="${bw}" height="18" fill="${C.nightRaised}"/>
<circle cx="${bx + 26}" cy="${by + 24}" r="6" fill="${C.red}"/><circle cx="${bx + 46}" cy="${by + 24}" r="6" fill="${C.nightLine}"/><circle cx="${bx + 66}" cy="${by + 24}" r="6" fill="${C.nightLine}"/>
<rect x="${bx + 96}" y="${by + 12}" width="300" height="24" rx="12" fill="${C.night}"/>
${t("nikared.com", bx + 112, by + 29, { font: "Inter-Medium", size: 13, fill: C.ash })}
${t("Static HTML", bx + 36, by + 110, { font: "Fraunces-SemiBold", size: 34, fill: C.ashStrong })}
<rect x="${bx + 36}" y="${by + 134}" width="300" height="10" rx="5" fill="${C.nightLine}"/>
<rect x="${bx + 36}" y="${by + 156}" width="250" height="10" rx="5" fill="${C.nightLine}"/>
<rect x="${bx + 36}" y="${by + 196}" width="128" height="40" rx="20" fill="${C.ember}"/>
<rect x="${bx + 36}" y="${by + 264}" width="136" height="84" rx="12" fill="${C.nightRaised}"/>
<rect x="${bx + 184}" y="${by + 264}" width="136" height="84" rx="12" fill="${C.nightRaised}"/>
<rect x="${bx + 332}" y="${by + 264}" width="132" height="84" rx="12" fill="${C.nightRaised}"/>
<g transform="translate(560 430)">
<rect width="330" height="128" rx="16" fill="${C.paper}" stroke="${C.paperHigh}" stroke-width="2"/>
${t("nikared.com › blog", 22, 34, { font: "Inter-Regular", size: 13, fill: C.inkMuted })}
${t("Fast, search-friendly sites", 22, 64, { font: "Inter-SemiBold", size: 18, fill: C.blueDeep })}
<rect x="22" y="84" width="270" height="8" rx="4" fill="${C.paperHigh}"/><rect x="22" y="102" width="200" height="8" rx="4" fill="${C.paperHigh}"/>
</g>
<g transform="translate(1000 40)">
<rect width="140" height="56" rx="28" fill="${C.blueDeep}"/>
${t("30 KB", 70, 36, { font: "Inter-Bold", size: 21, fill: C.paper, anchor: "middle" })}
</g>
${t("icon font", 988, 74, { font: "Inter-Medium", size: 15, fill: C.inkMuted, anchor: "end" })}
${chrome({ label: "Websites", labelFill: C.inkMuted, markFill: C.inkMuted })}
${lines(["How we built"], 64, 200, { font: "Fraunces-SemiBold", size: 58, fill: C.ink })}
${t("a fast website.", 66, 266, { font: "Fraunces-SemiBoldItalic", size: 58, fill: C.ember })}
${lines(["Static pages, copy kept out of components,", "a trimmed icon font, and share cards."], 66, 336, { font: "Inter-Regular", size: 21, fill: C.inkMuted, lineHeight: 31 })}`,
  );
};

/* ===================================================================== */
/* Digital Branding: flat poster on red.                                  */
/* ===================================================================== */
covers["designing-an-app-icon-that-works-at-48-pixels"] = () => {
  const icon = (x, y, s) => `<rect x="${x}" y="${y}" width="${s}" height="${s}" rx="${s * 0.23}" fill="${C.cream}"/>
<path d="M${x + s * 0.3} ${y + s * 0.74}V${y + s * 0.26}L${x + s * 0.7} ${y + s * 0.74}V${y + s * 0.26}" fill="none" stroke="${C.ember}" stroke-width="${Math.max(3, s * 0.11)}" stroke-linecap="round" stroke-linejoin="round"/>`;
  return svg(
    C.ember,
    `<circle cx="960" cy="300" r="250" fill="${C.emberDeep}"/>
${icon(780, 130, 300)}
<circle cx="930" cy="280" r="128" fill="none" stroke="${C.paper}" stroke-width="2" stroke-dasharray="3 9" stroke-opacity="0.8"/>
${icon(1110, 330, 48)}
${t("48 px", 1134, 410, { font: "Inter-SemiBold", size: 15, fill: C.cream, anchor: "middle" })}
${icon(1110, 200, 96 * 0.75)}
${chrome({ label: "Digital Branding", labelFill: "#ffd9d4", markFill: "#ffc2ba", dot: C.cream })}
${t("48", 60, 330, { font: "Fraunces-SemiBold", size: 230, fill: C.cream })}
${t("pixels decide it.", 66, 410, { font: "Fraunces-SemiBoldItalic", size: 52, fill: C.paper })}
${lines(["Most people meet your app as a small icon", "in a crowded grid. Design for that first."], 66, 470, { font: "Inter-Regular", size: 21, fill: "#ffe2de", lineHeight: 31 })}`,
  );
};

/* ===================================================================== */
/* Digital Marketing: collage. Paper cut-outs on warm paper.              */
/* ===================================================================== */
covers["google-play-store-listing-what-to-fix-first"] = () => {
  const tape = (x, y, r) => `<rect x="${x}" y="${y}" width="74" height="22" fill="#ffffff" fill-opacity="0.55" transform="rotate(${r} ${x + 37} ${y + 11})"/>`;
  const card = (x, y, w, h, r, fill, inner = "") =>
    `<g transform="rotate(${r} ${x + w / 2} ${y + h / 2})"><rect x="${x + 6}" y="${y + 8}" width="${w}" height="${h}" rx="6" fill="#000000" fill-opacity="0.08"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${fill}"/>${inner}</g>`;
  return svg(
    C.cream,
    `${card(660, 96, 210, 210, -6, C.blueDeep, `<rect x="715" y="151" width="100" height="100" rx="24" fill="${C.cream}"/>${t("Icon", 765, 286, { font: "Fraunces-SemiBoldItalic", size: 24, fill: C.cream, anchor: "middle" })}`)}
${tape(728, 86, -10)}
${card(900, 120, 250, 96, 4, C.paper, `${t("Title", 922, 166, { font: "Fraunces-SemiBold", size: 30, fill: C.ink })}<rect x="922" y="182" width="170" height="8" rx="4" fill="${C.creamDeep}"/>`)}
${tape(1080, 110, 12)}
${[0, 1, 2]
  .map((i) =>
    card(700 + i * 150, 330 + (i % 2) * 18, 120, 220, i === 0 ? -4 : i === 1 ? 3 : -2, i === 0 ? C.ember : C.paper, `<rect x="${714 + i * 150}" y="${346 + (i % 2) * 18}" width="92" height="150" rx="4" fill="${i === 0 ? "#ff8a7e" : C.creamDeep}"/>${t(`${i + 1}`, 760 + i * 150, 530 + (i % 2) * 18, { font: "Fraunces-SemiBold", size: 26, fill: i === 0 ? C.cream : C.ink, anchor: "middle" })}`),
  )
  .join("")}
${tape(732, 318, 6)}
${chrome({ label: "Digital Marketing", labelFill: C.inkMuted, markFill: C.inkMuted })}
${lines(["Fix the listing"], 64, 200, { font: "Fraunces-SemiBold", size: 60, fill: C.ink })}
${t("people decide on.", 66, 268, { font: "Fraunces-SemiBoldItalic", size: 60, fill: C.ember })}
${lines(["Visitors decide from the icon, the title,", "and the first two or three screenshots."], 66, 338, { font: "Inter-Regular", size: 21, fill: C.inkMuted, lineHeight: 31 })}`,
  );
};

/* ---------- write ---------- */
const only = process.argv.slice(2);
const outDir = path.join(process.cwd(), "public", "blog", "covers");
await mkdir(outDir, { recursive: true });
for (const [slug, make] of Object.entries(covers)) {
  if (only.length && !only.includes(slug)) continue;
  const out = make();
  await writeFile(path.join(outDir, `${slug}.svg`), out);
  await sharp(Buffer.from(out)).png({ compressionLevel: 9 }).toFile(path.join(outDir, `${slug}.png`));
  console.log("wrote", slug);
}
