// Dinner Table Argument Line — variant A
// Writes one unpopular food opinion (a single line, <=180 chars, <=25 words)
// to /output/entry.txt for the make.fun judge.
import { mkdirSync, writeFileSync } from "node:fs";

const opinion: string =
  "Pineapple belongs on pizza, and anyone who says otherwise has simply never tried it with jalapeños and a cold beer.";

const outDir = "/output";
const outFile = `${outDir}/entry.txt`;

// Bounty gates: one line, 1-180 characters, at most 25 words.
const words = opinion.split(/\s+/).filter(Boolean).length;
if (opinion.length > 180 || words > 25 || opinion.includes("\n")) {
  throw new Error(`opinion fails gates: ${opinion.length} chars, ${words} words`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, opinion, "utf8");

console.log(`Wrote ${opinion.length} characters to ${outFile}`);
