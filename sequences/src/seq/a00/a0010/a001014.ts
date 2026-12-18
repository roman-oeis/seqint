import { defineSequence } from "#shared/define";

export default defineSequence({
  id: "A001014",
  offset: 0,
  *generator() {
    let n = 0n;
    while (true) {
      yield n ** 6n;
      n++;
    }
  },
});
