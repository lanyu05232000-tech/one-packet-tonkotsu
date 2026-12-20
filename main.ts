// One Packet, One Genius Upgrade entry.
// The upgrade: an egg-yolk and Kewpie emulsion base, tempered with the
// steaming broth, turning thin instant soup into tonkotsu-style cream.
import { mkdirSync, writeFileSync } from "node:fs";

const base = "Whisk 15g Kewpie mayo with one egg yolk in the bowl";
const temper = "then stream in the steaming broth over 30 seconds";
const payoff =
  "it emulsifies into silky, ivory tonkotsu cream clinging to every strand";
const line = `${base}, ${temper}: ${payoff}.`;

if (line.length > 180) throw new Error("over the 180-char limit");
if ((line.match(/\./g) ?? []).length !== 1) {
  throw new Error("entry must be exactly one sentence");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
console.log(line);
