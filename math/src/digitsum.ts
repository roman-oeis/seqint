import { sum } from "./sum";

export function digitsum(n: bigint): bigint {
  return sum(Array.from(n.toString(), BigInt));
}
