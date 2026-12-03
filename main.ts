// One-Star Earth: An Alien's Verdict — make.fun entry.
// Writes a two-sentence one-star review of Earth, filed by a
// disappointed alien tourist, to /output/entry.txt.
// Node 22, standard library only. No network, no external files.
const fs = require("node:fs");
const path = require("node:path");

const ENTRY =
  "The welcome drink was complimentary oxygen, which was generous, but checkout took eighty years and the front desk charged extra for weather. One star; I will not be returning to this planet.";

function main() {
  // Gate self-check: 1-250 chars, non-blank, at most two sentences.
  const text = ENTRY.trim();
  if (text.length < 1 || text.length > 250) {
    throw new Error("entry must be 1-250 characters, got " + text.length);
  }
  const sentences = text.split(/[.!?]+/).filter((s) => s.trim().length > 0);
  if (sentences.length > 2) {
    throw new Error("entry must be at most two sentences, got " + sentences.length);
  }
  const outDir = "/output";
  fs.mkdirSync(outDir, { recursive: true });
  // Clear only the files inside the output dir, never the dir itself.
  for (const f of fs.readdirSync(outDir)) {
    fs.rmSync(path.join(outDir, f), { recursive: true, force: true });
  }
  // Write exactly the entry text, no trailing newline, so the file
  // is byte-identical to the reviewed line.
  fs.writeFileSync(path.join(outDir, "entry.txt"), text, "utf8");
}

main();
