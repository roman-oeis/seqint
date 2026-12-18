import { defineSequence } from "#shared/define";

export default defineSequence({
  id: "A010878",
  offset: 0,
  *generator() {
    let n = 0n;
    while (true) {
      yield n;
      n = (n + 1n) % 9n;
    }
  },
});
