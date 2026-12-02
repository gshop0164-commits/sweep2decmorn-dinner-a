// Dinner Table Argument Line — variant A
// Writes one unpopular food opinion (a single line, <=180 chars, <=25 words)
// to /output/entry.txt for the make.fun judge.
import { mkdirSync, writeFileSync } from "node:fs";

const opinion: string =
  "Pineapple belongs on pizza, and anyone who says otherwise has simply never tried it with jalapeños and a cold beer.";

const outDir = "/output";
const outFile = `${outDir}/entry.txt`;

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, opinion, "utf8");

console.log(`Wrote ${opinion.length} characters to ${outFile}`);
