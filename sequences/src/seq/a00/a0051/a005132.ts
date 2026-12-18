import { defineSequence } from "#shared/define";

export default defineSequence({
  id: "A005132",
  offset: 0,
  *generator() {
    const seen = new Set<bigint>();
    let n = 0n,
      last = n;
    while (true) {
      const m = last - n;
      if (m > 0n && !seen.has(m)) yield (last = m);
      else yield (last += n);
      seen.add(last);
      n++;
    }
  },
});
