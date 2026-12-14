#!/usr/bin/env node
/**
 * Generate `public/images/og-debajyoti-dutta.webp` (1200x630 landscape OpenGraph card)
 * combining the author portrait (safely cropped with headroom inside a glowing obsidian ring)
 * with brand typography, key impact metrics, official tech logos, and `debajyotidutta.com`.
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

const PORTRAIT_SRC = path.join(ROOT_DIR, "public", "images", "debajyoti-dutta.webp");
const OUT_OG = path.join(ROOT_DIR, "public", "images", "og-debajyoti-dutta.webp");

function renderSiIcon(exportName, cx, cy, size, fill) {
  const res = si[exportName]?.({});
  if (!res) throw new Error(`Unknown react-icons/si export: ${exportName}`);
  const paths = res.props.children.map((c) => c.props.d).filter(Boolean);
  const scale = size / 24;
  const tx = cx - size / 2;
  const ty = cy - size / 2;
  const pathEls = paths.map((d) => `<path d="${d}" fill="${fill}" />`).join("");
  return `<g transform="translate(${tx.toFixed(2)}, ${ty.toFixed(2)}) scale(${scale.toFixed(4)})">${pathEls}</g>`;
}

const CX = 930;
const CY = 285;
const R = 164;
const PORTRAIT_SIZE = R * 2; // 328px diameter

// 1. Extract an 820x820 square anchored at top=0 (zero forehead cut!) and mask cleanly into a circle
const circleMaskSvg = Buffer.from(
  `<svg width="${PORTRAIT_SIZE}" height="${PORTRAIT_SIZE}" viewBox="0 0 ${PORTRAIT_SIZE} ${PORTRAIT_SIZE}" xmlns="http://www.w3.org/2000/svg">
    <circle cx="${R}" cy="${R}" r="${R}" fill="#FFFFFF"/>
  </svg>`
);

const portraitBuffer = await sharp(PORTRAIT_SRC)
  .extract({ left: 70, top: 0, width: 820, height: 820 })
  .resize(PORTRAIT_SIZE, PORTRAIT_SIZE)
  .composite([{ input: circleMaskSvg, blend: "dest-in" }])
  .png()
  .toBuffer();

const stackIcons = [
  { icon: "SiReact", color: "#61DAFB" },
  { icon: "SiNextdotjs", color: "#FFFFFF" },
  { icon: "SiTypescript", color: "#3178C6" },
  { icon: "SiNodedotjs", color: "#5FA04E" },
  { icon: "SiPython", color: "#FFD43B" },
  { icon: "SiRust", color: "#FB5607" },
  { icon: "SiDocker", color: "#2496ED" },
  { icon: "SiPostgresql", color: "#5B9EFF" },
];

const iconBadges = stackIcons
  .map((item, idx) => {
    const ix = 92 + idx * 62;
    const iy = 456;
    return `
      <circle cx="${ix}" cy="${iy}" r="23" fill="rgba(20, 18, 30, 0.92)" stroke="${item.color}" stroke-opacity="0.48" stroke-width="1.4"/>
      ${renderSiIcon(item.icon, ix, iy, 23, item.color)}`;
  })
  .join("");

const baseSvg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" width="1200" height="630">
  <defs>
    <radialGradient id="bg" cx="45%" cy="45%" r="70%">
      <stop offset="0%" stop-color="#171324"/>
      <stop offset="65%" stop-color="#100D18"/>
      <stop offset="100%" stop-color="#0D0C12"/>
    </radialGradient>
    <radialGradient id="glowViolet" cx="80%" cy="42%" r="42%">
      <stop offset="0%" stop-color="#8338EC" stop-opacity="0.34"/>
      <stop offset="100%" stop-color="#8338EC" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="glowBlue" cx="20%" cy="84%" r="44%">
      <stop offset="0%" stop-color="#3A86FF" stop-opacity="0.24"/>
      <stop offset="100%" stop-color="#3A86FF" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="spectrum" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#FFBE0B"/>
      <stop offset="25%" stop-color="#FB5607"/>
      <stop offset="50%" stop-color="#FF006E"/>
      <stop offset="75%" stop-color="#8338EC"/>
      <stop offset="100%" stop-color="#3A86FF"/>
    </linearGradient>
    <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FFBE0B"/>
      <stop offset="35%" stop-color="#FF006E"/>
      <stop offset="70%" stop-color="#8338EC"/>
      <stop offset="100%" stop-color="#3A86FF"/>
    </linearGradient>
    <pattern id="grid" width="44" height="44" patternUnits="userSpaceOnUse">
      <path d="M 44 0 L 0 0 0 44" fill="none" stroke="#FFFFFF" stroke-opacity="0.038" stroke-width="1"/>
    </pattern>
  </defs>

  <rect width="1200" height="630" fill="url(#bg)"/>
  <rect width="1200" height="630" fill="url(#grid)"/>
  <rect width="1200" height="630" fill="url(#glowBlue)"/>
  <rect width="1200" height="630" fill="url(#glowViolet)"/>

  <!-- Top Coolors Spectrum & Outer Frame -->
  <rect x="0" y="0" width="1200" height="5" fill="url(#spectrum)"/>
  <rect x="20" y="20" width="1160" height="590" rx="22" fill="none" stroke="rgba(255,255,255,0.10)" stroke-width="1.5"/>

  <!-- Portfolio Status Badge -->
  <rect x="68" y="58" width="290" height="38" rx="19" fill="rgba(22, 19, 34, 0.94)" stroke="#FFBE0B" stroke-opacity="0.55" stroke-width="1.5"/>
  <circle cx="90" cy="77" r="5" fill="#FFBE0B"/>
  <text x="106" y="82" fill="#FAF7F2" font-family="Menlo, Monaco, Consolas, monospace" font-size="14" font-weight="700">VERIFIED PORTFOLIO · 5+ YRS</text>

  <!-- Main Name & Role -->
  <text x="68" y="172" fill="#FFFFFF" font-family="Helvetica Neue, Arial, sans-serif" font-size="60" font-weight="800" letter-spacing="-0.8">Debajyoti Dutta</text>
  <text x="68" y="220" fill="#FFBE0B" font-family="Helvetica Neue, Arial, sans-serif" font-size="27" font-weight="700">Senior Full Stack &amp; Cloud Engineer</text>

  <!-- Concise Stack Summary -->
  <text x="68" y="268" fill="#D8D3E2" font-family="Helvetica Neue, Arial, sans-serif" font-size="19.5" font-weight="500">5+ Years Experience · MERN / PERN · Next.js · React Native</text>
  <text x="68" y="298" fill="#A6A0B8" font-family="Helvetica Neue, Arial, sans-serif" font-size="18.5" font-weight="500">Node.js · Python · Rust · Docker · AWS · GCP · Azure (AZ-400)</text>

  <!-- Impact Highlight Pills -->
  <g font-family="Helvetica Neue, Arial, sans-serif">
    <rect x="68" y="340" width="186" height="44" rx="12" fill="rgba(24, 21, 36, 0.92)" stroke="#8338EC" stroke-opacity="0.6" stroke-width="1.4"/>
    <text x="161" y="368" text-anchor="middle" fill="#FFFFFF" font-size="15" font-weight="700">~50% Latency Cut</text>

    <rect x="268" y="340" width="174" height="44" rx="12" fill="rgba(24, 21, 36, 0.92)" stroke="#3A86FF" stroke-opacity="0.6" stroke-width="1.4"/>
    <text x="355" y="368" text-anchor="middle" fill="#FFFFFF" font-size="15" font-weight="700">50K+ Live Users</text>

    <rect x="456" y="340" width="184" height="44" rx="12" fill="rgba(24, 21, 36, 0.92)" stroke="#FB5607" stroke-opacity="0.6" stroke-width="1.4"/>
    <text x="548" y="368" text-anchor="middle" fill="#FFFFFF" font-size="15" font-weight="700">3x Azure Certified</text>
  </g>

  <!-- Tech Stack Icons Row -->
  ${iconBadges}

  <!-- Bottom Meta Footer -->
  <line x1="68" y1="518" x2="1132" y2="518" stroke="rgba(255,255,255,0.11)" stroke-width="1"/>
  <text x="68" y="562" fill="#D8D3E2" font-family="Helvetica Neue, Arial, sans-serif" font-size="16.5" font-weight="600">Bangalore, India · Portfolio, Enterprise Case Studies &amp; Engineering Blog</text>

  <!-- Portrait Ring Frame (Right) -->
  <circle cx="${CX}" cy="${CY}" r="${R + 18}" fill="none" stroke="rgba(131, 56, 236, 0.25)" stroke-width="1.5" stroke-dasharray="10 8"/>
  <circle cx="${CX}" cy="${CY}" r="${R + 6}" fill="#0D0C12" stroke="url(#ringGrad)" stroke-width="5"/>
</svg>`;

const foregroundBadgeSvg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" width="1200" height="630">
  <rect x="${CX - 118}" y="${CY + R - 20}" width="236" height="40" rx="20" fill="rgba(13, 12, 18, 0.96)" stroke="#FFBE0B" stroke-opacity="0.78" stroke-width="1.6"/>
  <circle cx="${CX - 94}" cy="${CY + R}" r="5" fill="#FFBE0B"/>
  <text x="${CX + 8}" y="${CY + R + 5}" text-anchor="middle" fill="#FFBE0B" font-family="Menlo, Monaco, Consolas, monospace" font-size="15.5" font-weight="700">debajyotidutta.com</text>
</svg>`;

await sharp(Buffer.from(baseSvg))
  .composite([
    { input: portraitBuffer, left: CX - R, top: CY - R },
    { input: Buffer.from(foregroundBadgeSvg), left: 0, top: 0 },
  ])
  .webp({ quality: 86, effort: 6 })
  .toFile(OUT_OG);

console.log(`Generated ${OUT_OG} (${fs.statSync(OUT_OG).size} bytes)`);
