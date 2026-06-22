// Build/check for the Yazcraft Labs static site.
// No bundler: copies the static source into dist/. `--check` runs a smoke test instead.
import { cp, mkdir, rm, readFile, readdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url)) + "/..";
const SOURCES = ["index.html", "assets"];

async function check() {
  const errors = [];
  for (const s of SOURCES) {
    if (!existsSync(join(root, s))) errors.push(`missing source: ${s}`);
  }
  const html = await readFile(join(root, "index.html"), "utf8");
  const required = [
    "Développement logiciel sur-mesure", // service line 1
    "Intégration IA", // service line 2
    "mailto:yassir.aourir@gmail.com", // working contact path
    'lang="fr"', // French primary
    '<meta name="viewport"', // responsive
  ];
  for (const token of required) {
    if (!html.includes(token)) errors.push(`index.html missing required content: "${token}"`);
  }
  const assets = await readdir(join(root, "assets"));
  for (const f of ["styles.css", "main.js"]) {
    if (!assets.includes(f)) errors.push(`missing asset: ${f}`);
  }
  if (errors.length) {
    console.error("✗ website check failed:\n  - " + errors.join("\n  - "));
    process.exit(1);
  }
  console.log("✓ website check passed (service lines, contact path, fr lang, responsive, assets).");
}

async function build() {
  const dist = join(root, "dist");
  await rm(dist, { recursive: true, force: true });
  await mkdir(dist, { recursive: true });
  for (const s of SOURCES) {
    await cp(join(root, s), join(dist, s), { recursive: true });
  }
  // Disable Jekyll processing on GitHub Pages.
  await (await import("node:fs/promises")).writeFile(join(dist, ".nojekyll"), "");
  console.log("✓ built static site -> dist/");
}

if (process.argv.includes("--check")) {
  await check();
} else {
  await build();
}
