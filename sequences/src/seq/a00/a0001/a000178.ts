import { defineSequence } from "#shared/define";

export default defineSequence({
  id: "A000178",
  offset: 0,
  *generator() {
    let n = 0n,
      m = 1n,
      i = 1n;

    while (true) {
      yield m;
      n++;
      i *= n;
      m *= i;
    }
  },
});
