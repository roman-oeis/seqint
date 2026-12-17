import { expect, test } from "bun:test";

import type { Sequence } from "#shared/define";

export function testSequence(seq: Sequence, limit: number = 50) {
  test(seq.id, async () => {
    const arr = seq.generator().take(limit).toArray();
    expect(arr).toHaveLength(limit);
    const string = arr.join(", ");
    expect(string).toMatchSnapshot();
  });
}
