import { binomial } from "@seqint/math/binomial";

import { defineSequence } from "#shared/define";

export default defineSequence({
  id: "A000108",
  offset: 0,
  *generator() {
    let n = 0n;
    while (true) {
      yield binomial(2n * n, n) / (n++ + 1n);
    }
  },
});
