// Twin Tales — Spot the Difference
// Entry point for the make.fun bounty. The game itself is the static
// game/index.html beside this file; this program packages game/ and
// screenshots/ into the output directory and writes dossier.json
// with the vendored make.fun library so the judge can score it.
//
// Local run:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Play locally:
//   node serve.ts   then open http://localhost:8080

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Scorer caps: keep the dossier text bounded, at most 4 screenshots
// of 256 KiB each, and the game tree inside the file/byte limits.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function copyTree(name: string): void {
  const src = join(here, name);
  if (!existsSync(src)) throw new Error(`${name}/ is missing beside main.ts`);
  cpSync(src, join(out, name), { recursive: true });
}

function listFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? listFiles(join(dir, e.name)) : [join(dir, e.name)],
  );
}

// Sanity-check the package before the dossier step: the entry page
// must exist and screenshots must be PNG or JPEG within the cap.
function checkPackage(): void {
  const index = join(out, 'game', 'index.html');
  if (!existsSync(index)) throw new Error('game/index.html is missing');
  for (const name of readdirSync(join(out, 'screenshots'))) {
    if (name.startsWith('.')) continue;
    if (!/\.(png|jpe?g)$/i.test(name)) throw new Error(`screenshots/${name} is not PNG/JPEG`);
    if (statSync(join(out, 'screenshots', name)).size > 262144) {
      throw new Error(`screenshots/${name} is over 256 KiB`);
    }
  }
}

function reportContents(): void {
  const gameFiles = listFiles(join(out, 'game'));
  const shots = readdirSync(join(out, 'screenshots')).filter((n) => !n.startsWith('.')).sort();
  const gameBytes = gameFiles.reduce((sum, f) => sum + statSync(f).size, 0);
  console.log(`Twin Tales: packaged ${gameFiles.length} game file(s), ${gameBytes} bytes`);
  console.log(`Twin Tales: ${shots.length} screenshot(s): ${shots.join(', ')}`);
}

mkdirSync(out, { recursive: true });
copyTree('game');
copyTree('screenshots');
checkPackage();
reportContents();

try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
  console.log('Twin Tales: dossier.json written');
} catch (err) {
  if (err instanceof DossierError) {
    console.error(`main.ts: dossier refused: ${err.message}`);
    process.exitCode = 1;
  } else {
    throw err;
  }
}
