import { defineSequence } from "#shared/define";

export default defineSequence({
  id: "A010864",
  offset: 0,
  *generator() {
    while (true) yield 25n;
  },
});
