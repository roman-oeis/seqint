import { defineSequence } from "#shared/define";

export default defineSequence({
  id: "A010857",
  offset: 0,
  *generator() {
    while (true) yield 18n;
  },
});
