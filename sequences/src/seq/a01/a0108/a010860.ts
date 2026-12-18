import { defineSequence } from "#shared/define";

export default defineSequence({
  id: "A010860",
  offset: 0,
  *generator() {
    while (true) yield 21n;
  },
});
