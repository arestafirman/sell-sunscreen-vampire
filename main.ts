// Sell Sunscreen to a Vampire — entry program.
//
// Writes the single line that sells sunscreen to a vampire to
// /output/entry.txt. Deterministic, no network, no dependencies,
// no randomness.
//
// The line: Court starts at 9 a.m., vampire, and you've ignored 412 jury
// summonses — SPF 50, and summons #413 is the one that finally seats you
// in the box.
//
// Beat 1 (setup): court opens at 9 a.m. and the vampire has already
// ignored 412 jury summonses — a daytime civic duty he cannot dodge
// forever. Beat 2 (punch, final clause): summons #413, a concrete
// numbered artefact, finally seats him in the jury box. The threat is
// real — show up or face the warrant — so the vampire actually buys.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The one line. A single line, 1-199 characters.
const ENTRY =
  "Court starts at 9 a.m., vampire, and you've ignored 412 jury summonses — SPF 50, and summons #413 is the one that finally seats you in the box.";

// Fail loudly in local testing rather than silently failing the gate:
// one line, 1 to 199 characters, not only white space.
if (ENTRY.length < 1 || ENTRY.length > 199 || !/\S/.test(ENTRY)) {
  throw new Error(`invalid entry: ${ENTRY.length} characters`);
}
if (ENTRY.includes("\n")) {
  throw new Error("invalid entry: must be a single line");
}

// Grader writes to /output/entry.txt; OUTPUT_DIR lets us test locally
// without root. Default matches the competition gate exactly.
const outDir = process.env.OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
