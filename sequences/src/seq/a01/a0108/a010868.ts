import { defineSequence } from "#shared/define";

export default defineSequence({
  id: "A010868",
  offset: 0,
  *generator() {
    while (true) yield 29n;
  },
});
