import { defineSequence } from "#shared/define";

export default defineSequence({
  id: "A010722",
  offset: 0,
  *generator() {
    while (true) yield 6n;
  },
});
