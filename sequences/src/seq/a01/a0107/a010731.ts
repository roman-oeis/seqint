import { defineSequence } from "#shared/define";

export default defineSequence({
  id: "A010731",
  offset: 0,
  *generator() {
    while (true) yield 8n;
  },
});
