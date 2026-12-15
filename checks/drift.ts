/**
 * `npm run drift`: what is generated still matches the tokens.
 *
 * It renders in memory and compares with the files on disk. It never writes, so it can fail: a
 * hand-edited generated file, or a token changed without regenerating, is caught here. Because the
 * generated CSS is committed, every value change also shows in a diff, which is what a lock file
 * would have been for.
 */
import { readFileSync } from "node:fs";
import { registry } from "../tokens/registry";
import { GENERATED_CSS, GENERATED_JSON, renderCss, renderJson } from "../tokens/render";

const read = (path: string) => {
  try {
    return readFileSync(path, "utf8");
  } catch {
    return null;
  }
};

export function driftProblems(
  files = { css: read(GENERATED_CSS), json: read(GENERATED_JSON), globals: read("app/globals.css") },
) {
  const problems: string[] = [];
  if (files.css !== renderCss(registry))
    problems.push(`${GENERATED_CSS} does not match tokens/tokens.ts · run \`npm run tokens\`, never edit it by hand.`);
  if (files.json !== renderJson(registry))
    problems.push(`${GENERATED_JSON} does not match tokens/tokens.ts · run \`npm run tokens\`, never edit it by hand.`);
  // The one hand-written sheet joins the other two and styles nothing, so no value can hide in it.
  const rules = (files.globals ?? "")
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .split("\n")
    .filter((l) => l.trim() !== "");
  if (rules.length === 0)
    problems.push("app/globals.css is missing or empty · it must import tailwindcss and the generated tokens.");
  for (const line of rules) {
    if (!/^@import\s+"[^"]+";$/.test(line.trim()))
      problems.push(
        `app/globals.css holds a rule of its own (${line.trim().slice(0, 40)}) · put the value in tokens/tokens.ts.`,
      );
  }
  return problems;
}

if (process.argv[1]?.endsWith("drift.ts")) {
  const problems = driftProblems();
  for (const p of problems) console.error(`✗ ${p}`);
  if (problems.length > 0) process.exit(1);
  console.log("✓ generated files match the tokens");
}
