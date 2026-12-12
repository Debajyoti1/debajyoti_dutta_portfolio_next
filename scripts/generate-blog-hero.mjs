#!/usr/bin/env node
/**
 * Generate a 1200x630 WebP blog hero image in `public/images/blog/<slug>.webp`
 * featuring official SVG tech logos from `react-icons/si`, short topic banner,
 * optional AI backdrop image, and `Written by Debajyoti Dutta` / `debajyotidutta.com` credit.
 *
 * Usage example:
 *   node scripts/generate-blog-hero.mjs --config /tmp/hero-config.json
 *
 * Config JSON shape:
 * {
 *   "slug": "my-post-slug",
 *   "mode": "hub" | "compare" | "trio",
 *   "badge": "CATEGORY TAG",
 *   "headline": "SHORT HERO TITLE",
 *   "subtitle": "Key Architecture · Topic · Stack",
 *   "accent": "#3A86FF",
 *   "backdrop": "/optional/path/to/background.jpg",
 *   // hub mode:
 *   "primary": { "icon": "SiDocker", "color": "#2496ED", "label": "Docker" },
 *   "satellites": [
 *     { "icon": "SiNextdotjs", "color": "#FFFFFF", "label": "Next.js" },
 *     { "icon": "SiNodedotjs", "color": "#5FA04E", "label": "Node.js" },
 *     { "icon": "SiPostgresql", "color": "#5B9EFF", "label": "PostgreSQL" },
 *     { "icon": "SiNginx", "color": "#00C853", "label": "Nginx" }
 *   ]
 *   // compare mode: "left", "right", optional "arrow": "->" or "VS"
 *   // trio mode: "items": [ {icon, color, label}, ...3 items ]
 * }
 */

import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, "..");
const require = createRequire(path.join(ROOT_DIR, "package.json"));
const sharp = require("sharp");
const si = require("react-icons/si");

function esc(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function getSiPaths(exportName) {
  const res = si[exportName]?.({});
  if (!res) {
    throw new Error(`Unknown react-icons/si export: "${exportName}"`);
  }
  return res.props.children.map((c) => c.props.d).filter(Boolean);
}

function renderSiIcon(exportName, cx, cy, size, fill) {
  const paths = getSiPaths(exportName);
  const scale = size / 24;
  const tx = cx - size / 2;
  const ty = cy - size / 2;
  const pathEls = paths.map((d) => `<path d="${d}" fill="${fill}" />`).join("");
  return `<g transform="translate(${tx.toFixed(2)}, ${ty.toFixed(2)}) scale(${scale.toFixed(4)})">${pathEls}</g>`;
}

function drawMedallion(x, y, radius, borderColor, glowColor, item, labelFontSize = 15) {
  const iconSize = Math.round(radius * 0.96);
  const iconSvg = item.customSvg
    ? `<g transform="translate(${x}, ${y - 6})">${item.customSvg}</g>`
    : renderSiIcon(item.icon, x, y - 6, iconSize, item.color);

  return `
  <g>
    <circle cx="${x}" cy="${y}" r="${radius + 10}" fill="${glowColor}" fill-opacity="0.16"/>
    <circle cx="${x}" cy="${y}" r="${radius}" fill="rgba(16, 14, 24, 0.92)" stroke="${borderColor}" stroke-opacity="0.72" stroke-width="2.5"/>
    ${iconSvg}
    <rect x="${x - 68}" y="${y + radius - 14}" width="136" height="28" rx="14" fill="#0D0C12" stroke="${borderColor}" stroke-opacity="0.55" stroke-width="1.2"/>
    <text x="${x}" y="${y + radius + 5}" text-anchor="middle" fill="#FAF7F2" font-family="Helvetica Neue, Arial, sans-serif" font-size="${labelFontSize}" font-weight="700">${esc(item.label)}</text>
  </g>`;
}

function buildOverlaySvg(cfg) {
  let centerVisual = "";
  const accent = cfg.accent || "#8338EC";

  if (cfg.mode === "hub") {
    const cx = 600;
    const cy = 245;
    const coords = [
      [250, 185],
      [250, 315],
      [950, 185],
      [950, 315],
    ];
    const satsList = cfg.satellites ?? [];
    const lines = coords
      .slice(0, satsList.length)
      .map(
        ([sx, sy], i) => `
      <path d="M ${sx < cx ? sx + 56 : sx - 56} ${sy} C ${sx < cx ? 390 : 810} ${sy}, ${sx < cx ? 430 : 770} ${cy}, ${sx < cx ? cx - 94 : cx + 94} ${cy}"
            fill="none" stroke="${satsList[i].color}" stroke-opacity="0.6" stroke-width="2.5" stroke-dasharray="6 4"/>
      <circle cx="${sx < cx ? sx + 56 : sx - 56}" cy="${sy}" r="4" fill="${satsList[i].color}"/>`
      )
      .join("");
    const sats = coords
      .slice(0, satsList.length)
      .map(([sx, sy], i) =>
        drawMedallion(sx, sy, 48, satsList[i].color, satsList[i].color, satsList[i], 13)
      )
      .join("");
    const main = drawMedallion(cx, cy, 88, accent, accent, cfg.primary, 16);
    centerVisual = lines + sats + main;
  } else if (cfg.mode === "compare") {
    const leftX = 415;
    const rightX = 785;
    const cy = 242;
    const vsText = esc(cfg.arrow || "VS");
    const connector = `
      <line x1="${leftX + 94}" y1="${cy}" x2="${rightX - 94}" y2="${cy}" stroke="url(#spectrumLine)" stroke-width="3"/>
      <circle cx="600" cy="${cy}" r="34" fill="#14111F" stroke="${accent}" stroke-width="2.5"/>
      <text x="600" y="${cy + 7}" text-anchor="middle" fill="#FFBE0B" font-family="Helvetica Neue, Arial, sans-serif" font-size="22" font-weight="800">${vsText}</text>`;
    const leftM = drawMedallion(leftX, cy, 86, cfg.left.color, cfg.left.color, cfg.left, 16);
    const rightM = drawMedallion(rightX, cy, 86, cfg.right.color, cfg.right.color, cfg.right, 16);
    centerVisual = connector + leftM + rightM;
  } else if (cfg.mode === "trio") {
    const xs = [330, 600, 870];
    const cy = 242;
    const connectors = `
      <line x1="${xs[0] + 82}" y1="${cy}" x2="${xs[1] - 82}" y2="${cy}" stroke="url(#spectrumLine)" stroke-width="3.5"/>
      <line x1="${xs[1] + 82}" y1="${cy}" x2="${xs[2] - 82}" y2="${cy}" stroke="url(#spectrumLine)" stroke-width="3.5"/>
      <polygon points="${xs[1] - 92},${cy - 8} ${xs[1] - 78},${cy} ${xs[1] - 92},${cy + 8}" fill="#FFBE0B"/>
      <polygon points="${xs[2] - 92},${cy - 8} ${xs[2] - 78},${cy} ${xs[2] - 92},${cy + 8}" fill="#3A86FF"/>`;
    const meds = xs
      .map((x, i) =>
        drawMedallion(x, cy, 76, cfg.items[i].color, cfg.items[i].color, cfg.items[i], 15)
      )
      .join("");
    centerVisual = connectors + meds;
  } else {
    throw new Error(`Unsupported mode "${cfg.mode}". Expected hub | compare | trio.`);
  }

  return `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" width="1200" height="630">
  <defs>
    <radialGradient id="scrim" cx="50%" cy="46%" r="60%">
      <stop offset="0%" stop-color="#0D0C12" stop-opacity="0.72"/>
      <stop offset="68%" stop-color="#0D0C12" stop-opacity="0.56"/>
      <stop offset="100%" stop-color="#0D0C12" stop-opacity="0.88"/>
    </radialGradient>
    <linearGradient id="spectrumLine" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#FFBE0B"/>
      <stop offset="25%" stop-color="#FB5607"/>
      <stop offset="50%" stop-color="#FF006E"/>
      <stop offset="75%" stop-color="#8338EC"/>
      <stop offset="100%" stop-color="#3A86FF"/>
    </linearGradient>
    <linearGradient id="bottomFade" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#0D0C12" stop-opacity="0"/>
      <stop offset="45%" stop-color="#0D0C12" stop-opacity="0.78"/>
      <stop offset="100%" stop-color="#0D0C12" stop-opacity="0.96"/>
    </linearGradient>
  </defs>

  <rect width="1200" height="630" fill="url(#scrim)"/>
  <rect x="0" y="340" width="1200" height="290" fill="url(#bottomFade)"/>
  <rect x="0" y="0" width="1200" height="5" fill="url(#spectrumLine)"/>
  <rect x="18" y="18" width="1164" height="594" rx="22" fill="none" stroke="rgba(255,255,255,0.10)" stroke-width="1.5"/>

  <rect x="44" y="40" width="290" height="36" rx="18" fill="rgba(16, 14, 24, 0.90)" stroke="${accent}" stroke-opacity="0.65" stroke-width="1.5"/>
  <circle cx="64" cy="58" r="5" fill="${accent}"/>
  <text x="80" y="63" fill="#FAF7F2" font-family="Helvetica Neue, Arial, sans-serif" font-size="13.5" font-weight="700" letter-spacing="1.2">${esc(cfg.badge)}</text>

  <rect x="920" y="40" width="236" height="36" rx="18" fill="rgba(16, 14, 24, 0.90)" stroke="rgba(182, 137, 250, 0.45)" stroke-width="1.2"/>
  <text x="1038" y="63" text-anchor="middle" fill="#D8D3E2" font-family="Helvetica Neue, Arial, sans-serif" font-size="13" font-weight="600">ENGINEERING DEEP DIVE</text>

  ${centerVisual}

  <text x="600" y="448" text-anchor="middle" fill="#FFFFFF" font-family="Helvetica Neue, Arial, sans-serif" font-size="36" font-weight="800" letter-spacing="0.6">${esc(cfg.headline)}</text>
  <text x="600" y="486" text-anchor="middle" fill="#D8D3E2" font-family="Helvetica Neue, Arial, sans-serif" font-size="19" font-weight="500">${esc(cfg.subtitle)}</text>

  <line x1="44" y1="528" x2="1156" y2="528" stroke="rgba(255,255,255,0.12)" stroke-width="1"/>
  <rect x="44" y="546" width="280" height="40" rx="20" fill="rgba(20, 18, 30, 0.92)" stroke="rgba(131, 56, 236, 0.48)" stroke-width="1.2"/>
  <circle cx="66" cy="566" r="10" fill="#8338EC"/>
  <text x="66" y="570" text-anchor="middle" fill="#FFFFFF" font-family="Helvetica Neue, Arial, sans-serif" font-size="10.5" font-weight="800">DD</text>
  <text x="86" y="571" fill="#E6E1F0" font-family="Helvetica Neue, Arial, sans-serif" font-size="14.5" font-weight="600">Written by Debajyoti Dutta</text>

  <rect x="912" y="546" width="244" height="40" rx="20" fill="rgba(20, 18, 30, 0.96)" stroke="#FFBE0B" stroke-opacity="0.72" stroke-width="1.5"/>
  <circle cx="934" cy="566" r="5" fill="#FFBE0B"/>
  <text x="948" y="571" fill="#FFBE0B" font-family="Menlo, Monaco, Consolas, monospace" font-size="15.5" font-weight="700">debajyotidutta.com</text>
</svg>
`;
}

function buildFallbackBackdrop(accent = "#8338EC") {
  return `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" width="1200" height="630">
  <defs>
    <radialGradient id="fbg" cx="50%" cy="48%" r="65%">
      <stop offset="0%" stop-color="#1E1628"/><stop offset="65%" stop-color="#110E19"/><stop offset="100%" stop-color="#0D0C12"/>
    </radialGradient>
    <radialGradient id="fg1" cx="25%" cy="35%" r="45%">
      <stop offset="0%" stop-color="${accent}" stop-opacity="0.30"/><stop offset="100%" stop-color="${accent}" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="fg2" cx="75%" cy="35%" r="45%">
      <stop offset="0%" stop-color="#3A86FF" stop-opacity="0.24"/><stop offset="100%" stop-color="#3A86FF" stop-opacity="0"/>
    </radialGradient>
    <pattern id="fp" width="48" height="48" patternUnits="userSpaceOnUse">
      <path d="M 48 0 L 0 0 0 48" fill="none" stroke="#FFFFFF" stroke-opacity="0.045" stroke-width="1"/>
    </pattern>
  </defs>
  <rect width="1200" height="630" fill="url(#fbg)"/>
  <rect width="1200" height="630" fill="url(#fp)"/>
  <rect width="1200" height="630" fill="url(#fg1)"/>
  <rect width="1200" height="630" fill="url(#fg2)"/>
</svg>`;
}

const args = process.argv.slice(2);
if (args.includes("--help") || args.includes("-h")) {
  console.log("Usage: node scripts/generate-blog-hero.mjs --config <path/to/config.json>");
  process.exit(0);
}

const cfgIdx = args.indexOf("--config");
if (cfgIdx === -1 || !args[cfgIdx + 1]) {
  console.error("Missing --config <json-path>. Run with --help for details.");
  process.exit(1);
}

const cfg = JSON.parse(fs.readFileSync(path.resolve(args[cfgIdx + 1]), "utf8"));
if (!cfg.slug) {
  throw new Error("Config JSON must include `slug`.");
}

const outDir = path.join(ROOT_DIR, "public", "images", "blog");
fs.mkdirSync(outDir, { recursive: true });
const outPath = path.join(outDir, `${cfg.slug}.webp`);

const baseInput =
  cfg.backdrop && fs.existsSync(cfg.backdrop)
    ? sharp(cfg.backdrop).resize(1200, 630, { fit: "cover", position: "centre" }).modulate({ brightness: 0.72 })
    : sharp(Buffer.from(buildFallbackBackdrop(cfg.accent))).resize(1200, 630);

await baseInput
  .composite([{ input: Buffer.from(buildOverlaySvg(cfg)), top: 0, left: 0 }])
  .webp({ quality: 84, effort: 6 })
  .toFile(outPath);

console.log(`Generated ${outPath} (${fs.statSync(outPath).size} bytes)`);
