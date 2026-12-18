import { defineSequence } from "#shared/define";

export default defineSequence({
  id: "A000108",
  offset: 0,
  *generator() {
    let n = 0n,
      c = 1n;

    while (true) {
      yield c;
      c = (c * 2n * (2n * n + 1n)) / (n++ + 2n);
    }
  },
});
