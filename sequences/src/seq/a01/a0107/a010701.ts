import { defineSequence } from "#shared/define";

export default defineSequence({
  id: "A010701",
  offset: 0,
  *generator() {
    while (true) yield 3n;
  },
});
