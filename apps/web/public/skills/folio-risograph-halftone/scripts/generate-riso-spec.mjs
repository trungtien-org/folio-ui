#!/usr/bin/env node
const PRESETS = {
  "botanical-duotone": {
    motif: "botanical",
    paperColor: "#FAF5EA",
    inkA: "#FF48B0",
    inkB: "#3255A4",
    dotSpacing: 7,
    angleA: 15,
    angleB: 75,
    offsetX: 3,
    offsetY: 2,
  },
  "sunflower-press": {
    motif: "editorial-sun",
    paperColor: "#F2ECE0",
    inkA: "#FFB511",
    inkB: "#F15060",
    inkC: "#3255A4",
    dotSpacing: 8,
    angleA: 15,
    angleB: 75,
    offsetX: 4,
    offsetY: 2,
  },
  "cyanotype-arch": {
    motif: "architecture",
    paperColor: "#EDF3F7",
    inkA: "#62A8E5",
    inkB: "#3255A4",
    dotSpacing: 6,
    angleA: 22,
    angleB: 72,
    offsetX: 2,
    offsetY: 2,
  },
};

const idx = process.argv.indexOf("--preset");
const key = idx >= 0 && process.argv[idx + 1] ? process.argv[idx + 1] : "botanical-duotone";
const spec = PRESETS[key] || PRESETS["botanical-duotone"];

const jsx = `<RisographDuotoneCanvas
  motif="${spec.motif}"
  paperColor="${spec.paperColor}"
  inkA="${spec.inkA}"
  inkB="${spec.inkB}"${spec.inkC ? `\n  inkC="${spec.inkC}"` : ""}
  dotSpacing={${spec.dotSpacing}}
  angleA={${spec.angleA}}
  angleB={${spec.angleB}}
  offsetX={${spec.offsetX}}
  offsetY={${spec.offsetY}}
  showExport
/>`;

console.log(JSON.stringify({ preset: key, spec, jsx }, null, 2));
