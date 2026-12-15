/**
 * `npm run allow`: the exceptions, counted.
 *
 * An exception is ESLint's own comment, on one line, naming the rule and saying why:
 *
 *     // eslint-disable-next-line no-restricted-syntax -- the map tile sets its own size
 *
 * A reason is required. A whole-file or block disable is refused: an exception excuses one line.
 * An exception that excuses nothing is already an error (reportUnusedDisableDirectives).
 * The count is written in ratchet.json and may only go down. Raising it is a decision made in the
 * open, by editing that file in the same change. The reasons, read together, are the list of
 * decisions the system has not made yet.
 */
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ROOTS = ["app", "components", "tokens"];
const RATCHET = "checks/ratchet.json";

export type Found = { file: string; line: number; text: string };

export function sourceFiles(roots = ROOTS): string[] {
  const out: string[] = [];
  const walk = (dir: string) => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const path = join(dir, entry.name);
      if (entry.isDirectory()) walk(path);
      else if (/\.(ts|tsx)$/.test(entry.name) && !/\.test\.tsx?$/.test(entry.name)) out.push(path);
    }
  };
  roots.forEach(walk);
  return out;
}

export function examine(files: { file: string; source: string }[]) {
  const exceptions: Found[] = [];
  const problems: string[] = [];
  for (const { file, source } of files) {
    source.split("\n").forEach((text, i) => {
      const at = `${file}:${i + 1}`;
      if (/@ts-ignore|@ts-nocheck/.test(text)) problems.push(`${at} · a type error is not silenced · fix the type.`);
      if (!/eslint-disable/.test(text)) return;
      const m = text.match(/eslint-disable-next-line\s+(\S+(?:\s*,\s*\S+)*)\s+--\s+(.+?)\s*(\*\/\}?)?$/);
      if (!/eslint-disable-next-line/.test(text)) {
        problems.push(`${at} · an exception excuses one line · use eslint-disable-next-line <rule> -- <why>.`);
      } else if (!m || m[2]!.trim().split(/\s+/).length < 3) {
        problems.push(
          `${at} · an exception names its rule and says why · eslint-disable-next-line <rule> -- <why, in a few words>.`,
        );
      } else {
        exceptions.push({ file, line: i + 1, text: text.trim() });
      }
    });
  }
  return { exceptions, problems };
}

if (process.argv[1]?.endsWith("allow.ts")) {
  const files = sourceFiles().map((file) => ({ file, source: readFileSync(file, "utf8") }));
  if (files.length === 0) {
    console.error("✗ found no source files to read · the check is looking in the wrong place.");
    process.exit(1);
  }
  const { exceptions, problems } = examine(files);
  const allowed: number = JSON.parse(readFileSync(RATCHET, "utf8")).exceptions;
  const count = exceptions.length;

  if (process.argv.includes("--update")) {
    if (count > allowed) {
      console.error(
        `✗ ${count} exceptions, ${allowed} allowed · --update only lowers the number. To raise it, edit ${RATCHET} by hand, in the change that adds the exception.`,
      );
      process.exit(1);
    }
    writeFileSync(RATCHET, `${JSON.stringify({ exceptions: count }, null, 2)}\n`);
  } else if (count > allowed) {
    problems.push(
      `${count} exceptions, ${allowed} allowed · remove one, or raise the number in ${RATCHET} as a decision.`,
    );
  } else if (count < allowed) {
    problems.push(
      `${count} exceptions, ${allowed} allowed · good: lower the number with \`npm run allow -- --update\`.`,
    );
  }

  for (const p of problems) console.error(`✗ ${p}`);
  if (problems.length > 0) process.exit(1);
  for (const e of exceptions) console.log(`  ${e.file}:${e.line}  ${e.text}`);
  console.log(`✓ ${count} exception(s) across ${files.length} files, each with a reason`);
}
