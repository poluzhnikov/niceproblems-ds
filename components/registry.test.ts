import { readdirSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { components } from "./registry";

const dir = new URL(".", import.meta.url).pathname;
const files = readdirSync(dir)
  .filter((f) => /\.tsx?$/.test(f) && !/\.test\.tsx?$/.test(f) && f !== "registry.ts")
  .map((f) => f.replace(/\.tsx?$/, ""))
  .sort();

describe("the library is closed", () => {
  it("found component files to check", () => {
    expect(files.length).toBeGreaterThan(0);
  });

  it("every file in components/ has a line in the registry, and every line has a file", () => {
    expect(files).toEqual(Object.keys(components).sort());
  });

  it.each(Object.entries(components))("%s exports what its line says", (name, entry) => {
    const source = readFileSync(`${dir}${name}.tsx`, "utf8");
    expect(source).toMatch(new RegExp(`export function ${entry.export}\\b`));
  });

  it.each(Object.entries(components))("%s says what it is for, in a sentence", (_name, entry) => {
    for (const sentence of [entry.job, entry.lesson]) {
      expect(sentence.trim().split(/\s+/).length).toBeGreaterThanOrEqual(4);
      expect(sentence.trim()).toMatch(/\.$/);
    }
  });
});
