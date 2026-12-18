import { defineSequence } from "#shared/define";

export default defineSequence({
  id: "A000400",
  offset: 0,
  *generator() {
    let n = 1n;
    while (true) {
      yield n;
      n *= 6n;
    }
  },
});
