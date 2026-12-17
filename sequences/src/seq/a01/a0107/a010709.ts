import { defineSequence } from "#shared/define";

export default defineSequence({
  id: "A010709",
  offset: 0,
  *generator() {
    while (true) yield 4n;
  },
});
