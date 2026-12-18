import { defineSequence } from "#shared/define";

export default defineSequence({
  id: "A010858",
  offset: 0,
  *generator() {
    while (true) yield 19n;
  },
});
