import { defineSequence } from "#shared/define";

export default defineSequence({
  id: "A007395",
  offset: 0,
  *generator() {
    while (true) yield 2n;
  },
});
