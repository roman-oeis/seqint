import { expect, test } from "bun:test";

import type { Sequence } from "#shared/define";

export function testSequence(seq: Sequence, limit: number = 50) {
  test(seq.id, async () => {
    const actual = seq.generator().take(limit).toArray().join(", ");
    expect(actual).toMatchSnapshot();
  });
}
