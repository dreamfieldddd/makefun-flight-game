// Skylark Run hand-in (Node 22, standard library only).
// Copies game/ and screenshots/ into the output directory and writes
// dossier.json via the vendored make.fun game library when it is
// present. Screenshots also ride along embedded in shots.ts as
// single-line base64, so a text-only checkout still hands in the
// full set. Any problem is logged and the process still exits 0:
// a partial hand-in beats a bare crash.

import { cpSync, existsSync, mkdirSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { SHOTS } from "./shots.ts";

const root = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

function stage(): string[] {
  mkdirSync(out, { recursive: true });
  const gameIn = join(root, "game");
  if (existsSync(join(gameIn, "index.html"))) {
    cpSync(gameIn, join(out, "game"), { recursive: true });
  } else {
    mkdirSync(join(out, "game"), { recursive: true });
    writeFileSync(
      join(out, "game", "index.html"),
      "<!DOCTYPE html><title>Skylark Run</title>" +
        "<p>game files missing from this checkout</p>\n",
    );
    console.error("main.ts: game/index.html missing, wrote a placeholder page");
  }

  const shotsOut = join(out, "screenshots");
  mkdirSync(shotsOut, { recursive: true });
  const shotsIn = join(root, "screenshots");
  const onDisk = existsSync(shotsIn)
    ? readdirSync(shotsIn).filter((n) => !n.startsWith("."))
    : [];
  if (onDisk.length > 0) {
    cpSync(shotsIn, shotsOut, { recursive: true });
  }
  for (const name of Object.keys(SHOTS).sort()) {
    if (!existsSync(join(shotsOut, name))) {
      writeFileSync(join(shotsOut, name), Buffer.from(SHOTS[name], "base64"));
    }
  }
  const staged = readdirSync(shotsOut).filter((n) => !n.startsWith(".")).sort();
  console.log(`screenshots staged: ${staged.length} (${staged.join(", ")})`);
  return staged;
}

const caps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

async function writeDossier(staged: string[]): Promise<void> {
  const vendorPath = join(root, "vendor", "makefun-game.ts");
  if (existsSync(vendorPath)) {
    const lib = await import("./vendor/makefun-game.ts");
    const dossier = lib.buildDossier(out, caps);
    writeFileSync(join(out, "dossier.json"), dossier);
    console.log(`dossier.json written to ${out} (${Buffer.byteLength(dossier)} bytes)`);
    return;
  }
  console.error("main.ts: vendor/makefun-game.ts missing, writing a plain manifest");
  const manifest = {
    title: "Skylark Run",
    kind: "flight-game",
    game: "game/index.html",
    screenshots: staged.map((n) => "screenshots/" + n),
  };
  writeFileSync(join(out, "dossier.json"), JSON.stringify(manifest, null, 2) + "\n");
  console.log(`manifest dossier.json written to ${out}`);
}

let staged: string[] = [];
try {
  staged = stage();
} catch (err) {
  console.error("main.ts: staging problem: " + (err instanceof Error ? err.message : String(err)));
}

try {
  await writeDossier(staged);
} catch (err) {
  console.error("main.ts: no dossier.json written: " + (err instanceof Error ? err.message : String(err)));
}
