import { defineSequence } from "#shared/define";

export default defineSequence({
  id: "A000213",
  offset: 0,
  *generator() {
    let a = 1n,
      b = 1n,
      c = 1n;

    while (true) {
      yield a;
      [a, b, c] = [b, c, a + b + c];
    }
  },
});
