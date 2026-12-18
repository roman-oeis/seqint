import { defineSequence } from "#shared/define";

export default defineSequence({
  id: "A000578",
  offset: 0,
  *generator() {
    let n = 0n;
    while (true) {
      yield n ** 3n;
      n++;
    }
  },
});
