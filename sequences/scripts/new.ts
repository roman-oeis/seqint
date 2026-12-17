import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

function usageError(message: string): never {
  console.error(`Error: ${message}`);
  console.error("Usage: bun run new <id> [id ...]");
  console.error("Examples: bun run new 45 47  |  bun run new A000045 a000047");
  process.exit(1);
}

const args = process.argv.slice(2);

if (args.length === 0) {
  usageError("at least one sequence ID is required.");
}

const MAX_ID = 999_999;
const seen = new Set<string>();
const ids: string[] = [];

for (const arg of args) {
  const raw = arg.trim();
  const match = /^a?(\d+)$/i.exec(raw);
  if (!match) {
    usageError(
      `invalid sequence ID "${arg}". Expected a number optionally prefixed with "a"/"A" (e.g. 45, 000045, A000045).`,
    );
  }

  const n = Number(match[1]);
  if (!Number.isInteger(n) || n < 1 || n > MAX_ID) {
    usageError(`sequence ID "${arg}" is out of range. Expected 1..${MAX_ID}.`);
  }

  const id = `a${String(n).padStart(6, "0")}`;
  if (!seen.has(id)) {
    seen.add(id);
    ids.push(id);
  }
}

const sequencesRoot = path.resolve(import.meta.dir, "..", "src", "seq");

type Result = {
  id: string;
  seq: "created" | "skipped";
  seqReason?: string;
  test: "created" | "updated" | "skipped";
  testReason?: string;
};

const results: Result[] = [];

function detectEol(text: string): string {
  return text.includes("\r\n") ? "\r\n" : "\n";
}

function insertSorted(
  lines: string[],
  extractId: (line: string) => string | undefined,
  newId: string,
  newLine: string,
): string[] {
  const out = lines.slice();
  let lastMatch = -1;

  for (let i = 0; i < out.length; i++) {
    const id = extractId(out[i]!);
    if (!id) continue;
    lastMatch = i;
    if (newId < id) {
      out.splice(i, 0, newLine);
      return out;
    }
  }

  if (lastMatch === -1) return [...out, newLine];
  out.splice(lastMatch + 1, 0, newLine);
  return out;
}

for (const id of ids) {
  const shard1 = id.slice(0, 3);
  const shard2 = id.slice(0, 5);
  const dir = path.join(sequencesRoot, shard1, shard2);
  const seqFile = path.join(dir, `${id}.ts`);
  const testFile = path.join(dir, `${shard2}.test.ts`);

  mkdirSync(dir, { recursive: true });

  let seq: Result["seq"] = "created";
  let seqReason: string | undefined;
  if (existsSync(seqFile)) {
    seq = "skipped";
    seqReason = "already exists";
  } else {
    const upperId = id.toUpperCase();
    const content = `import { defineSequence } from "#shared/define";

export default defineSequence({
  id: "${upperId}",
  offset: 0,
  *generator() {
    yield 0n;
  },
});
`;
    writeFileSync(seqFile, content, "utf8");
  }

  let test: Result["test"];
  let testReason: string | undefined;
  const importLine = `import ${id} from "./${id}";`;
  const callLine = `testSequence(${id});`;

  if (!existsSync(testFile)) {
    const testContent = `import { testSequence } from "#test/shared";

${importLine}

${callLine}
`;
    writeFileSync(testFile, testContent, "utf8");
    test = "created";
  } else {
    const existing = readFileSync(testFile, "utf8");
    const hasImport =
      existing.includes(importLine) ||
      new RegExp(`\\bimport\\s+${id}\\s+from\\s+["']\\./${id}["'];?`).test(
        existing,
      );
    const hasCall =
      existing.includes(callLine) ||
      new RegExp(`\\btestSequence\\(\\s*${id}\\s*\\);?`).test(existing);

    if (hasImport && hasCall) {
      test = "skipped";
      testReason = "entry already exists";
    } else {
      const usesExplicit =
        existing.includes("testSequence") &&
        /from\s+["']\.\/a\d{6}["']/.test(existing);
      if (!usesExplicit) {
        test = "skipped";
        testReason = "unrecognized test format";
      } else {
        const eol = detectEol(existing);
        const hasTrailingNewline = existing.endsWith("\n");
        let lines = existing.replace(/\r?\n$/, "").split(/\r?\n/);
        if (hasTrailingNewline && lines[lines.length - 1] === "") {
          // keep a single trailing-empty sentinel out of the way; we'll restore via join+eol
        }

        if (!hasImport) {
          lines = insertSorted(
            lines,
            (line) =>
              /^import\s+\w+\s+from\s+["']\.\/(a\d{6})["'];?\s*$/.exec(
                line,
              )?.[1],
            id,
            importLine,
          );
        }
        if (!hasCall) {
          lines = insertSorted(
            lines,
            (line) => /^testSequence\(\s*(a\d{6})\s*\);?\s*$/.exec(line)?.[1],
            id,
            callLine,
          );
        }

        let updated = lines.join(eol);
        if (hasTrailingNewline && !updated.endsWith(eol)) {
          updated += eol;
        }

        if (updated !== existing) {
          writeFileSync(testFile, updated, "utf8");
          test = "updated";
          testReason = "added entry";
        } else {
          test = "skipped";
          testReason = "no changes needed";
        }
      }
    }
  }

  results.push({ id, seq, seqReason, test, testReason });
}

for (const r of results) {
  const seqMsg =
    r.seq === "created"
      ? `created ${r.id}.ts`
      : `skipped ${r.id}.ts (${r.seqReason})`;
  const testName = `${r.id.slice(0, 5)}.test.ts`;
  const testMsg =
    r.test === "created"
      ? `created ${testName}`
      : r.test === "updated"
        ? `updated ${testName} (${r.testReason})`
        : `skipped ${testName} (${r.testReason})`;
  console.log(`${r.id}: ${seqMsg}; ${testMsg}`);
}

const createdSeqs = results.filter((r) => r.seq === "created").length;
const skippedSeqs = results.filter((r) => r.seq === "skipped").length;
const createdTests = results.filter((r) => r.test === "created").length;
const updatedTests = results.filter((r) => r.test === "updated").length;
const skippedTests = results.filter((r) => r.test === "skipped").length;

console.log(
  `\nDone. Sequences: ${createdSeqs} created, ${skippedSeqs} skipped. Tests: ${createdTests} created, ${updatedTests} updated, ${skippedTests} skipped.`,
);
