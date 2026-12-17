import { defineSequence } from "#shared/define";

export default defineSequence({
  id: "A001478",
  offset: 1,
  *generator() {
    let n = -1n;
    while (true) yield n--;
  },
});
