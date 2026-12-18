import { defineSequence } from "#shared/define";

export default defineSequence({
  id: "A010850",
  offset: 0,
  *generator() {
    while (true) yield 11n;
  },
});
