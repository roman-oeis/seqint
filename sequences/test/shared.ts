import { expect, test } from "bun:test";

import type { Sequence } from "#shared/define";

type Cache = Map<string, string[]>;

let cache: Cache | undefined;

async function loadStripped(): Promise<Cache> {
  if (cache) return cache;

  const file = Bun.file(".data/stripped");
  if (!(await file.exists())) {
    throw new Error(
      "Missing .data/stripped. Run your fetch-oeis script first.",
    );
  }

  const text = await file.text();
  cache = new Map();

  for (const line of text.split(/\r?\n/)) {
    if (!line || line.startsWith("#")) continue;

    const comma = line.indexOf(",");
    if (comma === -1) continue;

    const id = line.slice(0, comma).trim();
    const terms = line
      .slice(comma + 1)
      .split(",")
      .filter(Boolean);
    cache.set(id, terms);
  }

  return cache;
}

export function testSequence(seq: Sequence, limit: number = 100) {
  test(seq.id, async () => {
    const stripped = await loadStripped();
    const expected = stripped.get(seq.id);

    if (!expected) {
      throw new Error(`Sequence ${seq.id} not found in .data/stripped`);
    }

    const count = Math.min(limit, expected.length);
    const actual = Array.from(seq.generator().take(count), String);

    expect(actual).toEqual(expected.slice(0, count));
  });
}
