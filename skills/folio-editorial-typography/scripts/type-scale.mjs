#!/usr/bin/env node
const idx = process.argv.indexOf("--ratio");
const ratio = idx >= 0 && process.argv[idx + 1] ? Number(process.argv[idx + 1]) : 1.25;
const base = 16;

const steps = [
  { role: "micro-folio", exp: -2, lineHeight: 1.5, font: "IBM Plex Mono" },
  { role: "caption-ui", exp: -1, lineHeight: 1.55, font: "Be Vietnam Pro" },
  { role: "body-serif", exp: 0, lineHeight: 1.82, font: "Source Serif 4" },
  { role: "standfirst", exp: 1, lineHeight: 1.55, font: "Source Serif 4" },
  { role: "subhead", exp: 2, lineHeight: 1.3, font: "Fraunces" },
  { role: "headline", exp: 3, lineHeight: 1.18, font: "Fraunces" },
  { role: "masthead", exp: 4, lineHeight: 1.08, font: "Fraunces" },
];

console.log(
  JSON.stringify(
    {
      ratio,
      basePx: base,
      scale: steps.map((s) => ({
        ...s,
        px: Number((base * ratio ** s.exp).toFixed(1)),
      })),
    },
    null,
    2,
  ),
);
