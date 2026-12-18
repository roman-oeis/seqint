import { defineSequence } from "#shared/define";

export default defineSequence({
  id: "A010852",
  offset: 0,
  *generator() {
    while (true) yield 13n;
  },
});
