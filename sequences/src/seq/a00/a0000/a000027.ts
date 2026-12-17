import { defineSequence } from "#shared/define";

export default defineSequence({
  id: "A000027",
  offset: 1,
  *generator() {
    let n = 1n;
    while (true) yield n++;
  },
});
