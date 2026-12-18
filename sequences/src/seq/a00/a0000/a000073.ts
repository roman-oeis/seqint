import { defineSequence } from "#shared/define";

export default defineSequence({
  id: "A000073",
  offset: 0,
  *generator() {
    let a = 0n,
      b = 0n,
      c = 1n;

    while (true) {
      yield a;
      [a, b, c] = [b, c, a + b + c];
    }
  },
});
