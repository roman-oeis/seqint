import { defineSequence } from "#shared/define";

export default defineSequence({
  id: "A010872",
  offset: 0,
  *generator() {
    let n = 0n;
    while (true) {
      yield n;
      n = (n + 1n) % 3n;
    }
  },
});
