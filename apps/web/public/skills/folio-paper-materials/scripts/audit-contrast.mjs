#!/usr/bin/env node
const PALETTES = [
  { name: "risograph-light", bg: "#FAF5EA", fg: "#1D1B18", accent: "#C51D76" },
  { name: "risograph-dark", bg: "#16131A", fg: "#F6F0E4", accent: "#FF62B8" },
  { name: "broadsheet-light", bg: "#FBF9F4", fg: "#141311", accent: "#A6262C" },
  { name: "broadsheet-dark", bg: "#121110", fg: "#F0ECE2", accent: "#E05A5F" },
  { name: "notebook-light", bg: "#F5F2EB", fg: "#1E2A38", accent: "#B84432" },
  { name: "notebook-dark", bg: "#171A1F", fg: "#ECEAE2", accent: "#E5735E" },
  { name: "blueprint-light", bg: "#EBF2F7", fg: "#07263F", accent: "#0F4C7A" },
  { name: "blueprint-dark", bg: "#082038", fg: "#EAF3FA", accent: "#68CCF8" },
  { name: "zine-light", bg: "#EBE1CE", fg: "#181410", accent: "#B2251D" },
  { name: "zine-dark", bg: "#1C1814", fg: "#F4EBD8", accent: "#F0564A" },
];

function luminance(hex) {
  const n = hex.replace("#", "");
  const rgb = [0, 2, 4].map((i) => parseInt(n.slice(i, i + 2), 16) / 255);
  const lin = rgb.map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2];
}

function contrast(a, b) {
  const l1 = luminance(a);
  const l2 = luminance(b);
  return Number(((Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05)).toFixed(2));
}

const report = PALETTES.map((p) => {
  const bodyRatio = contrast(p.bg, p.fg);
  const accentRatio = contrast(p.bg, p.accent);
  return { ...p, bodyRatio, accentRatio, bodyAA: bodyRatio >= 7 ? "AAA" : bodyRatio >= 4.5 ? "AA" : "FAIL" };
});

console.log(JSON.stringify(report, null, 2));
