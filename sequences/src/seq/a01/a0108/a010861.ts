import { defineSequence } from "#shared/define";

export default defineSequence({
  id: "A010861",
  offset: 0,
  *generator() {
    while (true) yield 22n;
  },
});
