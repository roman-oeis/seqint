import { defineSequence } from "#shared/define";

export default defineSequence({
  id: "A010859",
  offset: 0,
  *generator() {
    while (true) yield 20n;
  },
});
