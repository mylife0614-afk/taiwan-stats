// TaiwanStats — hand-in program.
//
// Copies app/ and screenshots/ into the output directory and writes
// dossier.json there with buildDossier from vendor/makefun-frontend.ts.
// Standard library only; deterministic: files are copied in sorted
// order and nothing in the output depends on the time or the machine.
import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const root = process.cwd();
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(root, "out");

const appDir = join(root, "app");
const shotsDir = join(root, "screenshots");
for (const dir of [appDir, shotsDir]) {
  if (!existsSync(dir)) throw new Error(`missing directory: ${dir}`);
}

rmSync(outDir, { recursive: true, force: true });
mkdirSync(outDir, { recursive: true });
cpSync(appDir, join(outDir, "app"), { recursive: true });
cpSync(shotsDir, join(outDir, "screenshots"), { recursive: true });

const dossier = buildDossier(outDir, {
  text_max_bytes: 1572864,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
  app_path_max_bytes: 1000,
});
writeFileSync(join(outDir, "dossier.json"), dossier);

const shotCount = readdirSync(join(outDir, "screenshots")).filter((f) => /\.(png|jpe?g)$/i.test(f)).length;
console.log(`TaiwanStats: wrote ${outDir} (app + ${shotCount} screenshots + dossier.json, ${dossier.length} bytes)`);
