export function sum(arr: bigint[]): bigint {
  let total = 0n;
  for (const v of arr) total += v;
  return total;
}
