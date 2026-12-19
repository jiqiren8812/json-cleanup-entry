import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entry: string = `const { readFileSync } = require("node:fs");
const records = JSON.parse(readFileSync(0, "utf8"));
const firstById = new Map();
// Keep the first record for each id in one pass.
for (const record of records) {
  if (!firstById.has(record.id)) firstById.set(record.id, record);
}
// Sort numerically, including negatives and large safe integers.
const result = [...firstById.values()].sort((a, b) => (a.id > b.id) - (a.id < b.id));
process.stdout.write(JSON.stringify(result) + "\\n");
`;

const outputPath = process.argv[2] ?? "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, entry, "utf8");
