import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "In 2030 my face, voice, and walk will log me in everywhere — until a haircut, new shoes, and a sore throat lock me out of my own front door.";

console.log(line);

for (const target of ["/output/entry.txt", "./entry.txt"]) {
  try {
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, line + "\n", "utf8");
  } catch {
    // The other destination may still succeed; never fail the run over one path.
  }
}
