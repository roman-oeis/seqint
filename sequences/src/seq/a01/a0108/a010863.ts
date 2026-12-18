import { defineSequence } from "#shared/define";

export default defineSequence({
  id: "A010863",
  offset: 0,
  *generator() {
    while (true) yield 24n;
  },
});
