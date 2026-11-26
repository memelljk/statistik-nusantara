// Statistik Nusantara — the hand-in program (Node 22, standard library only).
//
// The site itself is plain static files in app/ (HTML, CSS and vanilla JS,
// no build step, nothing fetched from the network). This program's only job
// is to hand those files in: copy app/ and screenshots/ next to this file
// into the output directory, then write dossier.json there with the
// vendored make.fun library, so the judge can read the site's first load,
// its screenshots and its source. Leave vendor/makefun-frontend.ts alone:
// the scorer rebuilds the dossier with its own copy and compares bytes.
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
cpSync(join(here, "app"), join(outDir, "app"), { recursive: true });
mkdirSync(join(outDir, "screenshots"), { recursive: true });
if (existsSync(join(here, "screenshots"))) {
  cpSync(join(here, "screenshots"), join(outDir, "screenshots"), { recursive: true });
}

// The caps match the gate's own limits: at most 4 screenshots, each at most
// 256 KiB; at most 993 files and directories in app/, 16 MiB of app files in
// all; the dossier text capped at 160 KiB.
writeFileSync(
  join(outDir, "dossier.json"),
  buildDossier(outDir, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
