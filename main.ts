// The Solana One-Liner Open — make.fun entry (u-hamsyh-the-solana-one-liner-open-d06f1b73)
// Writes one line of copy pitching the Solana network (not a coin, price or return).
// Rules: one line, at most 200 characters.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const SCRIPT_DIR = dirname(fileURLToPath(import.meta.url));
// Output path is absolute in the grading sandbox; resolved, never bare-relative.
const OUT_PATH = resolve("/output", "entry.txt");

const LINE =
  "Solana: the network where your payment lands before you've finished blinking — " +
  "fast, cheap, and built for apps people actually use every day.";

// Self-check: pitches the network (speed, cost, everyday apps) — no coin, price or return mentioned.
if (LINE.length > 200) throw new Error(`line is ${LINE.length} chars, over the 200-char cap`);
if (LINE.includes("\n")) throw new Error("line must be a single line");

mkdirSync(dirname(OUT_PATH), { recursive: true });
writeFileSync(OUT_PATH, LINE, "utf8");
// Keep a copy beside the script so the entry is inspectable in the repo.
writeFileSync(resolve(SCRIPT_DIR, "entry.txt"), LINE, "utf8");
console.log(`wrote ${LINE.length} chars to ${OUT_PATH}`);
