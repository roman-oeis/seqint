import { defineSequence } from "#shared/define";

export default defineSequence({
  id: "A010870",
  offset: 0,
  *generator() {
    while (true) yield 31n;
  },
});
