import { readFileSync } from "node:fs";
const raw = readFileSync(0, "utf8").trim();
for (const line of raw ? raw.split("\n") : []) {
  const row = JSON.parse(line) as { method: string; path: string; ts: string; channel?: number };
  const utc = new Date(row.ts).toISOString();
  const ch = row.channel ?? 0;
  process.stdout.write(`${utc}\t${row.method.toUpperCase()}\t${row.path}\t${ch}\n`);
}