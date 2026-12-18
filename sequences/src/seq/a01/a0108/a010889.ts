import { defineSequence } from "#shared/define";

export default defineSequence({
  id: "A010889",
  offset: 0,
  *generator() {
    let n = 0n;
    while (true) {
      yield n + 1n;
      n = (n + 1n) % 10n;
    }
  },
});
