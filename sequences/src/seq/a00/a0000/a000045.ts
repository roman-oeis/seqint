import { defineSequence } from "#shared/define";

export default defineSequence({
  id: "A000045",
  offset: 0,
  *generator() {
    let a = 0n,
      b = 1n;

    while (true) {
      yield a;
      [a, b] = [b, a + b];
    }
  },
});
