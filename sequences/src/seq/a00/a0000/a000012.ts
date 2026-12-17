import { defineSequence } from "#shared/define";

export default defineSequence({
  id: "A000012",
  offset: 0,
  *generator() {
    while (true) yield 1n;
  },
});
