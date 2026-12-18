import { defineSequence } from "#shared/define";

export default defineSequence({
  id: "A010853",
  offset: 0,
  *generator() {
    while (true) yield 14n;
  },
});
