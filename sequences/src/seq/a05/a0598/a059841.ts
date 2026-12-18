import { defineSequence } from "#shared/define";

export default defineSequence({
  id: "A059841",
  offset: 0,
  *generator() {
    let n = 1n;
    while (true) {
      yield n;
      n = 1n - n;
    }
  },
});
