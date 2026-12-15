/**
 * Every rule, proven by breaking it once.
 *
 * Each case is a small piece of code with one planted mistake, linted with the real config as if
 * it sat at the given path. A rule that stops firing fails here, so a guard cannot go quiet
 * without anyone noticing. The clean cases are the control: the config must not refuse good code.
 */
import { ESLint } from "eslint";
import { describe, expect, it } from "vitest";

const eslint = new ESLint({ cwd: new URL("..", import.meta.url).pathname });

async function lint(path: string, code: string): Promise<string[]> {
  const [result] = await eslint.lintText(code, { filePath: path });
  return (result?.messages ?? []).map((m) => `${m.ruleId}: ${m.message}`);
}

const page = (jsx: string, imports = "") => `${imports}\nexport default function Page() {\n  return ${jsx};\n}\n`;

type Case = [name: string, path: string, code: string, expected: RegExp];

const refused: Case[] = [
  [
    "a default Tailwind colour",
    "app/x.tsx",
    page(`<div className="bg-gray-500" />`),
    /Unknown class detected: bg-gray-500/,
  ],
  [
    "a default Tailwind type size",
    "app/x.tsx",
    page(`<div className="text-2xl" />`),
    /Unknown class detected: text-2xl/,
  ],
  ["a number on the spacing scale", "app/x.tsx", page(`<div className="p-4" />`), /Unknown class detected: p-4/],
  ["a misspelled token", "app/x.tsx", page(`<div className="bg-acent" />`), /Unknown class detected: bg-acent/],
  ["a bracket value", "app/x.tsx", page(`<div className="pt-[13px]" />`), /bracket value/],
  ["a bracket colour", "app/x.tsx", page(`<div className="bg-[#fff]" />`), /bracket value/],
  ["a bare z-index", "app/x.tsx", page(`<div className="z-10" />`), /bare number is not a token/],
  ["a bare opacity", "app/x.tsx", page(`<div className="opacity-50" />`), /bare number is not a token/],
  ["a bare duration", "app/x.tsx", page(`<div className="duration-150" />`), /bare number is not a token/],
  ["a raw border", "app/x.tsx", page(`<div className="border-b" />`), /use border-hair/],
  ["a full radius", "app/x.tsx", page(`<div className="rounded-full" />`), /use rounded-control/],
  ["a ratio written as numbers", "app/x.tsx", page(`<div className="aspect-4/5" />`), /ratio comes from a token/],
  ["vertical space used sideways", "app/x.tsx", page(`<div className="px-block-section" />`), /block-\* is vertical/],
  [
    "horizontal space used vertically",
    "app/x.tsx",
    page(`<div className="py-inline-gutter" />`),
    /inline-\* is horizontal/,
  ],
  ["one token on both axes", "app/x.tsx", page(`<div className="gap-block-group" />`), /sets both axes/],
  ["a size used as space", "app/x.tsx", page(`<div className="px-size-control" />`), /size-\* is a width or a height/],
  ["an outer margin on a child", "app/x.tsx", page(`<div className="mt-block-group" />`), /parent owns the gap/],
  [
    "a bad class inside a condition",
    "app/x.tsx",
    page('<div className={`flex ${true ? "p-4" : ""}`} />'),
    /Unknown class detected: p-4/,
  ],
  [
    "a bad class inside a variant map",
    "components/x.tsx",
    `const VARIANT_CLASS = { loud: "bg-gray-500" };\nexport const x = VARIANT_CLASS;\n`,
    /Unknown class detected: bg-gray-500/,
  ],
  [
    "an inline style in a page",
    "app/x.tsx",
    page(`<div style={{ color: "red" }} />`),
    /inline style goes around the tokens/,
  ],
  [
    "an inline style in a component",
    "components/x.tsx",
    page(`<div style={{ color: "red" }} />`),
    /inline style goes around the tokens/,
  ],
  ["a raw heading in a page", "app/x.tsx", page(`<h1>Title</h1>`), /use <Text as/],
  ["a raw paragraph in a page", "app/x.tsx", page(`<p>Words</p>`), /use <Text as/],
  ["a raw button in a page", "app/x.tsx", page(`<button type="button">Go</button>`), /use <Button>/],
  ["a raw link in a page", "app/x.tsx", page(`<a href="/">Home</a>`), /use <Button>/],
  ["a raw input in a page", "app/x.tsx", page(`<input name="q" />`), /use <Field>/],
  ["a raw dialog in a page", "app/x.tsx", page(`<dialog open />`), /use <Drawer>/],
  ["a raw image in a page", "app/x.tsx", page(`<img src="/a.jpg" alt="" />`), /use <Picture/],
  [
    "the behaviour library in a page",
    "app/x.tsx",
    page(`<Dialog.Root />`, `import { Dialog } from "@base-ui/react/dialog";`),
    /stays behind our own components/,
  ],
  [
    "a framework in a component",
    "components/x.tsx",
    page(`<Link href="/" />`, `import Link from "next/link";`),
    /imports no framework/,
  ],
  [
    "the token source read past the registry",
    "app/x.tsx",
    `import { tokens } from "@/tokens/tokens";\nexport const x = tokens;\n`,
    /read through the registry/,
  ],
  [
    "the palette read outside tokens/",
    "app/x.tsx",
    `import { registry } from "@/tokens/registry";\nexport const x = registry.palette;\n`,
    /palette is sealed/,
  ],
  [
    "an exception that excuses nothing",
    "app/x.tsx",
    page(`<div className="flex" />`).replace(
      "  return",
      "  // eslint-disable-next-line no-restricted-syntax -- nothing here needs it\n  return",
    ),
    /Unused eslint-disable directive/,
  ],
];

const allowed: [name: string, path: string, code: string][] = [
  [
    "token classes and layout in a page",
    "app/x.tsx",
    page(`<div className="flex inset-0 gap-x-inline-gutter gap-y-block-group bg-page p-0 text-ink" />`),
  ],
  [
    "a named duration and the structural zero",
    "components/x.tsx",
    page(`<div className="opacity-0 transition-opacity duration-move" />`),
  ],
  [
    "the library inside a component",
    "components/x.tsx",
    page(`<Dialog.Root />`, `import { Dialog } from "@base-ui/react/dialog";`),
  ],
  [
    "a raw element inside a component",
    "components/x.tsx",
    page(`<button type="button" className="border-hair border-ink">Go</button>`),
  ],
  [
    "a type-only import of the token source",
    "components/x.tsx",
    `import type { tokens } from "@/tokens/tokens";\nexport type T = typeof tokens;\n`,
  ],
];

describe("the config refuses", () => {
  it("has cases to run", () => {
    expect(refused.length).toBeGreaterThan(20);
  });

  it.each(refused)("%s", async (_name, path, code, expected) => {
    const messages = await lint(path, code);
    expect(messages.join("\n")).toMatch(expected);
  });
});

describe("the config allows", () => {
  it.each(allowed)("%s", async (_name, path, code) => {
    expect(await lint(path, code)).toEqual([]);
  });
});

describe("every message says what to use instead", () => {
  it.each(refused.filter(([, , , e]) => !/Unknown class|Unused eslint/.test(e.source)))(
    "%s",
    async (_name, path, code) => {
      const ours = (await lint(path, code)).filter((m) => /no-restricted/.test(m));
      expect(ours.length).toBeGreaterThan(0);
      for (const message of ours) expect(message).toMatch(/ · (use|read|import|take|set|the parent) /);
    },
  );
});
