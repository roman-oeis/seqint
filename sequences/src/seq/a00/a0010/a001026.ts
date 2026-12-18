import { defineSequence } from "#shared/define";

export default defineSequence({
  id: "A001026",
  offset: 0,
  *generator() {
    let n = 1n;
    while (true) {
      yield n;
      n *= 17n;
    }
  },
});
