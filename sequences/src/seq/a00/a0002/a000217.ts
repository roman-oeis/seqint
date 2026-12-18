import { defineSequence } from "#shared/define";

export default defineSequence({
  id: "A000217",
  offset: 0,
  *generator() {
    let n = 0n,
      m = 0n;

    while (true) {
      yield m;
      n++;
      m += n;
    }
  },
});
