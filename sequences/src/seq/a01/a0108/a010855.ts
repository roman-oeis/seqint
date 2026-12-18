import { defineSequence } from "#shared/define";

export default defineSequence({
  id: "A010855",
  offset: 0,
  *generator() {
    while (true) yield 16n;
  },
});
