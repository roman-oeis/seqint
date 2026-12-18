import { digitsum } from "@seqint/math/digitsum";

import { defineSequence } from "#shared/define";

export default defineSequence({
  id: "A007953",
  offset: 0,
  *generator() {
    let n = 0n;
    while (true) yield digitsum(n++);
  },
});
