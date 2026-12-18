import { defineSequence } from "#shared/define";

export default defineSequence({
  id: "A010866",
  offset: 0,
  *generator() {
    while (true) yield 27n;
  },
});
