import { mkdir } from "node:fs/promises";
import { dirname } from "node:path";

const res = await fetch("https://oeis.org/stripped.gz");

if (!res.ok || !res.body) {
  throw new Error(`Failed to fetch stripped.gz: ${res.status}`);
}

const outPath = ".data/stripped";
await mkdir(dirname(outPath), { recursive: true });

const file = Bun.file(outPath);
if (await file.exists()) await file.delete();

const stream = res.body.pipeThrough(new DecompressionStream("gzip"));
const writer = file.writer();

for await (const chunk of stream) await writer.write(chunk);

await writer.end();
