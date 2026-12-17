import { defineSequence } from "#shared/define";

export default defineSequence({
  id: "A010734",
  offset: 0,
  *generator() {
    while (true) yield 9n;
  },
});
