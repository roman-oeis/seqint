import { defineSequence } from "#shared/define";

export default defineSequence({
  offset: 0,
  *generator() {
    yield 1;
  },
});
