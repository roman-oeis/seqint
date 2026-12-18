import { defineSequence } from "#shared/define";

export default defineSequence({
  id: "A000290",
  offset: 0,
  *generator() {
    let n = 0n;
    while (true) {
      yield n * n;
      n++;
    }
  },
});
