import { defineSequence } from "#shared/define";

export default defineSequence({
  id: "A010716",
  offset: 0,
  *generator() {
    while (true) yield 5n;
  },
});
