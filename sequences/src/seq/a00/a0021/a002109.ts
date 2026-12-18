import { defineSequence } from "#shared/define";

export default defineSequence({
  id: "A002109",
  offset: 0,
  *generator() {
    let n = 0n,
      m = 1n;

    while (true) {
      yield m;
      n++;
      m *= n ** n;
    }
  },
});
