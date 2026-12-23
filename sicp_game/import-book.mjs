// Optional, reproducible extraction from the MELPA Texinfo edition.
import { readFileSync, writeFileSync } from "node:fs";
import assert from "node:assert/strict";

const source = readFileSync(process.argv[2], "utf8");
const chapters = [];
const counts = [0, 0, 0, 0, 0];
for (const node of source.split("\x1f")) {
  const heading = node.match(/^\s*File: sicp.info,  Node: (?:Chapter |\d)[^\n]*\n\n([\d.]+) (.+)\n[=*.-]+\n/);
  if (!heading) continue;
  const [, id, title] = heading;
  const parts = node
    .slice(heading[0].length)
    .split(/^ *(?:\*Exercise (\d+\.\d+):\*|Exercise (2\.37)\n\.+$)/gm);
  const reading = parts.shift().trim();
  const exercises = {};
  for (let i = 0; i < parts.length; i += 3) {
    const key = parts[i] || parts[i + 1];
    const year = Number(id[0]);
    assert.equal(key, year + "." + ++counts[year - 1]);
    exercises[key] = parts[i + 2].trim();
  }
  chapters.push({ id, title, reading, exercises });
}
assert.deepEqual(counts, [46, 97, 82, 79, 52]);
assert.equal(chapters.length, 129);
writeFileSync(
  new URL("../docs/sicp_game/book.json", import.meta.url),
  JSON.stringify(chapters, null, 2) + "\n",
);
