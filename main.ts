// Entry point for ECHO5 (make.fun word game competition).
// Copies game/ and screenshots/ to /output (or MAKEFUN_OUTPUT_DIR) and writes /output/dossier.json.

import { cpSync, existsSync, lstatSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const gameSrc = join(here, 'game');
const shotsSrc = join(here, 'screenshots');
if (!existsSync(gameSrc) || !lstatSync(gameSrc).isDirectory()) {
  throw new Error('Missing game/ directory beside main.ts.');
}

mkdirSync(out, { recursive: true });
cpSync(gameSrc, join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(shotsSrc)) {
  const shotFiles = readdirSync(shotsSrc).filter((name) => !name.startsWith('.'));
  if (shotFiles.length < 3 || shotFiles.length > 4) {
    console.warn(`Warning: expected 3-4 screenshots, found ${shotFiles.length}.`);
  }
  cpSync(shotsSrc, join(out, 'screenshots'), { recursive: true });
}

const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  const dossier = buildDossier(out, caps);
  writeFileSync(join(out, 'dossier.json'), dossier);
} catch (err) {
  if (err instanceof DossierError) {
    console.error(`main.ts: buildDossier refused entry (${err.limit ?? 'gate'}): ${err.message}`);
    process.exitCode = 1;
  } else {
    throw err;
  }
}
