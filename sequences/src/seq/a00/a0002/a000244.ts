import { defineSequence } from "#shared/define";

export default defineSequence({
  id: "A000244",
  offset: 0,
  *generator() {
    let n = 1n;
    while (true) {
      yield n;
      n *= 3n;
    }
  },
});
