import { describe, expect, it } from "vitest";
import { registry } from "../tokens/registry";
import { renderCss, renderJson } from "../tokens/render";
import { examine, sourceFiles } from "./allow";
import { driftProblems } from "./drift";

const fresh = {
  css: renderCss(registry),
  json: renderJson(registry),
  globals: '@import "tailwindcss";\n@import "./tokens.generated.css";\n',
};

describe("the drift check", () => {
  it("passes when the files on disk match the tokens", () => {
    expect(driftProblems()).toEqual([]);
  });

  it("fails on a hand-edited generated sheet", () => {
    expect(driftProblems({ ...fresh, css: fresh.css.replace("#000000", "#111111") }).join()).toMatch(
      /does not match tokens/,
    );
  });

  it("fails on a stale JSON", () => {
    expect(driftProblems({ ...fresh, json: "{}" }).join()).toMatch(/tokens\.json does not match/);
  });

  it("fails when the hand-written sheet styles something itself", () => {
    expect(driftProblems({ ...fresh, globals: `${fresh.globals}body { margin: 8px; }\n` }).join()).toMatch(
      /holds a rule of its own/,
    );
  });

  it("fails when a generated file is missing", () => {
    expect(driftProblems({ ...fresh, css: null }).length).toBe(1);
  });
});

describe("the exception check", () => {
  const one = (source: string) => examine([{ file: "app/x.tsx", source }]);

  it("reads real source files", () => {
    expect(sourceFiles().length).toBeGreaterThan(5);
  });

  it("counts an exception that names its rule and says why", () => {
    const r = one("// eslint-disable-next-line no-restricted-syntax -- the map tile sets its own size");
    expect(r.exceptions.length).toBe(1);
    expect(r.problems).toEqual([]);
  });

  it("counts one written as a JSX comment", () => {
    const r = one("{/* eslint-disable-next-line no-restricted-syntax -- the map tile sets its own size */}");
    expect(r.exceptions.length).toBe(1);
  });

  it("refuses an exception with no reason", () => {
    expect(one("// eslint-disable-next-line no-restricted-syntax").problems.join()).toMatch(/says why/);
  });

  it("refuses a reason that is one word", () => {
    expect(one("// eslint-disable-next-line no-restricted-syntax -- needed").problems.join()).toMatch(/says why/);
  });

  it("refuses a whole-file disable", () => {
    expect(one("/* eslint-disable */").problems.join()).toMatch(/excuses one line/);
  });

  it("refuses a silenced type error", () => {
    expect(one("// @ts-ignore").problems.join()).toMatch(/not silenced/);
  });
});
