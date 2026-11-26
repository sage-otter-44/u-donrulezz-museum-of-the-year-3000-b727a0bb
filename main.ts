import { mkdirSync, writeFileSync } from "node:fs";

// Revision: sharper misreading — the fork as a weapon, the landfill as a
// burial ground, and a drawer full of them as evidence of constant warfare.
const entry =
  "Exhibit 47-B: 'Fork' (plastic, c. 2024). A four-pronged spear humans used to attack dinner, then buried after one battle — the wealthy owned hundreds, proof, scholars say, of constant warfare.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(entry);
console.log("chars:", entry.length);
