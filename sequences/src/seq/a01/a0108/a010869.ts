import { defineSequence } from "#shared/define";

export default defineSequence({
  id: "A010869",
  offset: 0,
  *generator() {
    while (true) yield 30n;
  },
});
