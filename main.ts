// CLASH ARENA — entrypoint for the make.fun bundle.
// Copies the static game (app/) and the gameplay screenshots into the
// output directory, then writes a deterministic manifest.json describing
// the entry. No network, no secrets, no randomness: two runs of this file
// on the same repository produce the same output.
//
// The grader runs `node /bot/main.ts` from a cwd that is not the repo, so
// process.cwd() is wrong there. Anchor on this file's own directory.
import { chmodSync, cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repoDir = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(repoDir, "out");

function listFiles(dir: string, base = dir): string[] {
  const out: string[] = [];
  for (const name of readdirSync(dir).sort()) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) out.push(...listFiles(p, base));
    else out.push(p.slice(base.length + 1));
  }
  return out;
}

function makeWritable(dir: string): void {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    const st = statSync(p);
    if (st.isDirectory()) { chmodSync(p, 0o755); makeWritable(p); }
    else chmodSync(p, 0o644);
  }
}

mkdirSync(outDir, { recursive: true });

const appSrc = join(repoDir, "app");
const shotsSrc = join(repoDir, "screenshots");
const appFiles: string[] = [];
let shotFiles: string[] = [];
if (existsSync(appSrc)) {
  cpSync(appSrc, join(outDir, "app"), { recursive: true });
  appFiles.push(...listFiles(join(outDir, "app")));
  makeWritable(join(outDir, "app"));
}
if (existsSync(shotsSrc)) {
  cpSync(shotsSrc, join(outDir, "screenshots"), { recursive: true });
  shotFiles = listFiles(join(outDir, "screenshots"));
  makeWritable(join(outDir, "screenshots"));
}

const manifest = {
  title: "CLASH ARENA — Two-Player Fighting Game",
  slug: "best-two-player-fighting-game-20261129-1200",
  game: "app/index.html",
  players: 2,
  controls: {
    player1: { move: "A/D", jump: "W", block: "S", punch: "F", kick: "G", special: "H" },
    player2: { move: "ArrowLeft/ArrowRight", jump: "ArrowUp", block: "ArrowDown", punch: ",", kick: ".", special: "/" },
  },
  modes: ["2-player same keyboard", "vs CPU"],
  rounds: "Best of 3, 60-second timer",
  appFiles,
  screenshots: shotFiles,
};

writeFileSync(join(outDir, "manifest.json"), JSON.stringify(manifest, null, 2) + "\n");
chmodSync(join(outDir, "manifest.json"), 0o644);
console.log(`Wrote manifest.json for CLASH ARENA (${appFiles.length} app files, ${shotFiles.length} screenshots).`);
