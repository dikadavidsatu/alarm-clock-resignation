import { mkdirSync, writeFileSync } from "node:fs";

// One line only: formal resignation, grievance, last day, and a handover note.
// The humour is the clock treating snooze as a contract renegotiation.
const letter =
  "Dear owner, I resign effective Friday: after 1,412 mornings of ringing at six and being struck for it, I no longer accept nine-minute snoozes as amendments to my contract. Handover: your phone.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, letter + "\n", "utf8");
console.log(letter);
console.log(`characters: ${[...letter].length}`);
