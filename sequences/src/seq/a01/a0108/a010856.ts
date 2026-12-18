import { defineSequence } from "#shared/define";

export default defineSequence({
  id: "A010856",
  offset: 0,
  *generator() {
    while (true) yield 17n;
  },
});
