export interface Sequence {
  readonly offset: number;
  generator(): Generator<number>;
}

export function defineSequence(sequence: Sequence): Sequence {
  return sequence;
}
