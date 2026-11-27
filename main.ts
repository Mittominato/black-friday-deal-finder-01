// DealScout — black-friday-deal-finder-01 entry program (Node 22, standard
// library only). It hands the static site in: it copies app/ and
// screenshots/ from beside this file to /output and writes
// /output/dossier.json, the summary the judge reads, with the vendored
// make.fun library. Every path is resolved from this file's own location,
// never from the working directory, so the program works no matter where
// the grader runs it from. Outside the grader's container,
// MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

// The repository root is the directory holding this file.
const repoRoot = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

function fail(message) {
  throw new Error(`black-friday-deal-finder-01: ${message}`);
}

function requireDirectory(path, label) {
  if (!existsSync(path) || !statSync(path).isDirectory()) {
    fail(`missing ${label} directory: ${path}`);
  }
}

function copyTree(from, to, label) {
  requireDirectory(from, label);
  mkdirSync(to, { recursive: true });
  cpSync(from, to, { recursive: true });
}

function handIn() {
  // The site and its screenshots are the entry; both must be present.
  copyTree(join(repoRoot, "app"), join(outDir, "app"), "app");
  copyTree(join(repoRoot, "screenshots"), join(outDir, "screenshots"), "screenshots");

  // The dossier is byte for byte what the vendored library writes from
  // the handed-in files, under the scorer's own caps. The grader runs this
  // program twice and both runs must write the same bytes, so build the
  // dossier a second time and refuse to hand in anything that is not
  // byte-identical — a nondeterministic dossier would fail the entry.
  const dossier = buildDossier(outDir, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  });
  const dossierAgain = buildDossier(outDir, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  });
  // buildDossier returns bytes, so compare them byte by byte (two byte
  // arrays are never identical by reference, even when their bytes match).
  const sameBytes =
    dossier.length === dossierAgain.length &&
    dossier.every((byte, i) => byte === dossierAgain[i]);
  if (!sameBytes) {
    fail("dossier is not deterministic between builds");
  }
  writeFileSync(join(outDir, "dossier.json"), dossier);
}

handIn();
