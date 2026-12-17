export interface Sequence {
  readonly id: string;
  readonly offset: number;
  generator(): Generator<bigint>;
}

export function defineSequence(sequence: Sequence): Sequence {
  return sequence;
}
