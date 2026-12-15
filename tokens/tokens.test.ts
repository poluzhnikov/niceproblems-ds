import { describe, expect, it } from "vitest";
import { contrast } from "./contrast";
import { pairings, problemsIn, registry } from "./registry";
import { tokens } from "./tokens";

/** The real tokens with one thing changed: each test breaks the file once and reads the refusal. */
function broken(change: (t: any) => void): string[] {
  const copy = structuredClone(tokens) as any;
  change(copy);
  return problemsIn(copy);
}

describe("the tokens as written", () => {
  it("have no problems", () => {
    expect(problemsIn(tokens)).toEqual([]);
  });

  it("declare at least one ink and surface pair, so the contrast check has something to hold", () => {
    expect(pairings(registry).length).toBeGreaterThan(0);
  });

  it("measure contrast the way WCAG does", () => {
    expect(contrast("#000000", "#ffffff")).toBeCloseTo(21, 5);
    expect(contrast("#777777", "#ffffff")).toBeCloseTo(4.48, 2);
  });
});

describe("a token file is refused when", () => {
  it("it has a key the schema does not know", () => {
    expect(broken((t) => (t.color.ink.hue = "black")).join()).toMatch(/unrecognized key/i);
  });

  it("a colour holds a raw hex where a palette name is meant", () => {
    expect(broken((t) => (t.color.ink.light = "#000000")).join()).toMatch(/kebab-case/);
  });

  it("a colour points at a palette entry that does not exist", () => {
    expect(broken((t) => (t.color.ink.light = "ebony")).join()).toMatch(/"ebony" is not in the palette/);
  });

  it("a colour has no dark value", () => {
    expect(broken((t) => delete t.color.ink.dark).join()).toMatch(/color\.ink\.dark/);
  });

  it("a token has no job", () => {
    expect(broken((t) => delete t.radius.control.job).join()).toMatch(/radius\.control\.job/);
  });

  it("a job is not a sentence", () => {
    expect(broken((t) => (t.radius.control.job = "Corners")).join()).toMatch(/at least four words/);
    expect(broken((t) => (t.radius.control.job = "The corner of a control")).join()).toMatch(/full stop/);
  });

  it("two tokens share one job", () => {
    expect(broken((t) => (t.color.focus.job = t.color.accent.job)).join()).toMatch(/same job as color\.accent/);
  });

  it("the palette holds one colour under two names", () => {
    expect(broken((t) => (t.palette["grey-50"] = t.palette.white)).join()).toMatch(/same colour as palette\.white/);
  });

  it("the palette holds a colour nothing reads", () => {
    expect(broken((t) => (t.palette.pink = "#ff00aa")).join()).toMatch(/palette\.pink: no colour reads it/);
  });

  it("a palette colour is not a hex", () => {
    expect(broken((t) => (t.palette.white = "white")).join()).toMatch(/lowercase #rrggbb/);
  });

  it("an ink is too faint on a surface it says it may sit on", () => {
    // Whatever the brand's values are, an ink the same colour as its surface is 1:1.
    expect(broken((t) => (t.color["ink-quiet"].light = t.color.page.light)).join()).toMatch(
      /ink-quiet on page \(light\) is 1\.00:1; AA needs 4\.5:1/,
    );
  });

  it("an ink names a surface that is not a colour", () => {
    expect(broken((t) => (t.color.ink.on = ["paper"])).join()).toMatch(/"paper" is not a colour/);
  });

  it("a pair cannot be measured because one side is see-through", () => {
    expect(broken((t) => (t.color.ink.on = ["scrim"])).join()).toMatch(/not opaque/);
  });

  it("a text style has no line height", () => {
    expect(broken((t) => delete t.text.body.lineHeight).join()).toMatch(/text\.body\.lineHeight/);
  });

  it("a length is not in px", () => {
    expect(broken((t) => (t.space.block.section.value = "2rem")).join()).toMatch(/written in px/);
  });

  it("the default transition names a duration that does not exist", () => {
    expect(broken((t) => (t.structural.transition.duration = "slow")).join()).toMatch(/"slow" is not a duration/);
  });

  it("reports every problem at once, not only the first", () => {
    const all = broken((t) => {
      t.color.ink.light = "ebony";
      t.palette.pink = "#ff00aa";
    });
    expect(all.length).toBeGreaterThanOrEqual(2);
  });
});
