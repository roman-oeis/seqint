import { defineSequence } from "#shared/define";

export default defineSequence({
  id: "A010854",
  offset: 0,
  *generator() {
    while (true) yield 15n;
  },
});
