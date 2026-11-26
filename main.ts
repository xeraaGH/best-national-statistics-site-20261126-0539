// Nusantara Stats — the hand-in program (Node 22, standard library only).
//
// The site is plain static files in app/ (index.html, CSS, ES modules, data),
// so handing it in is copying: app/ and screenshots/ go to /output, and
// dossier.json — the summary the judge reads (screenshots, first-load bytes,
// source outline) — is written by the vendored make.fun library, which must
// stay exactly as the kit shipped it (vendor/makefun-frontend.ts).
//
// Run it outside the grader with MAKEFUN_OUTPUT_DIR standing in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// The scorer's own caps: at most 4 screenshots, none over 256 KiB; app/ at
// most 993 files and directories and 16 MiB in all. The dossier text is
// capped at 160 KiB, so a big site still hands in cleanly.
writeFileSync(
  join(out, 'dossier.json'),
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
