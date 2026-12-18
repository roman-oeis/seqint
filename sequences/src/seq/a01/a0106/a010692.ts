import { defineSequence } from "#shared/define";

export default defineSequence({
  id: "A010692",
  offset: 0,
  *generator() {
    while (true) yield 10n;
  },
});
