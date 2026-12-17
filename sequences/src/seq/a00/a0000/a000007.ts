import { defineSequence } from "#shared/define";

export default defineSequence({
  id: "A000007",
  offset: 0,
  *generator() {
    yield 1n;
    while (true) yield 0n;
  },
});
