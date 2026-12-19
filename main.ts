import { existsSync, mkdirSync, writeFileSync } from "node:fs";

const line =
  "At midnight the fridge opens like a tiny theatre where the leftovers perform an improv show titled 'We Were Dinner Yesterday, Deal With It.'";

const outputDir = "/output";
const outputPath = `${outputDir}/entry.txt`;

if (!existsSync(outputDir)) {
  mkdirSync(outputDir, { recursive: true });
}

writeFileSync(outputPath, line + "\n", "utf8");
console.log(line);
console.log(`Characters: ${line.length}`);
