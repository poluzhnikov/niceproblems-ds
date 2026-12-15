/**
 * Turns the parsed tokens into text. Pure: it writes nothing, so the generator and the drift check
 * call the same functions and cannot disagree.
 */
import type { Theme } from "./registry";
import type { Tokens } from "./schema";

export const GENERATED_CSS = "app/tokens.generated.css";
export const GENERATED_JSON = "tokens/tokens.json";

const BANNER = "GENERATED from tokens/tokens.ts by `npm run tokens`. Do not edit: change the tokens.";

function colorVars(t: Tokens, theme: Theme, indent: string): string {
  return Object.entries(t.color)
    .map(([name, c]) => `${indent}--color-${name}: ${t.palette[c[theme]]};`)
    .join("\n");
}

export function renderCss(t: Tokens): string {
  const line = (key: string, value: string | number) => `  --${key}: ${value};`;
  const transition = t.structural.transition;
  const theme = [
    "  /* Every Tailwind default is removed: a class exists only if a token below backs it. */",
    "  --*: initial;",
    "",
    "  /* Structural: handed back on purpose. */",
    line("spacing-0", "0px"),
    line("default-transition-duration", t.duration[transition.duration]!.value),
    line("default-transition-timing-function", t.ease[transition.ease]!.value),
    "",
    "  /* Colour: the light map. The dark map follows the theme block. */",
    colorVars(t, "light", "  "),
    "",
    ...Object.entries(t.font).map(([n, f]) => line(`font-${n}`, f.stack)),
    "",
    ...Object.entries(t.text).flatMap(([n, s]) => [
      line(`text-${n}`, s.size),
      line(`text-${n}--line-height`, s.lineHeight),
      line(`text-${n}--font-weight`, s.weight),
      line(`text-${n}--letter-spacing`, s.tracking),
    ]),
    "",
    "  /* Spacing is two axes; sizes are a third family. The prefix says which. */",
    ...Object.entries(t.space.block).map(([n, s]) => line(`spacing-block-${n}`, s.value)),
    ...Object.entries(t.space.inline).map(([n, s]) => line(`spacing-inline-${n}`, s.value)),
    ...Object.entries(t.size).map(([n, s]) => line(`spacing-size-${n}`, s.value)),
    "",
    ...Object.entries(t.radius).map(([n, r]) => line(`radius-${n}`, r.value)),
    ...Object.entries(t.line).map(([n, l]) => line(`line-${n}`, l.value)),
    ...Object.entries(t.aspect).map(([n, a]) => line(`aspect-${n}`, a.value)),
    ...Object.entries(t.breakpoint).map(([n, b]) => line(`breakpoint-${n}`, b.value)),
    ...Object.entries(t.duration).map(([n, d]) => line(`transition-duration-${n}`, d.value)),
    ...Object.entries(t.ease).map(([n, e]) => line(`ease-${n}`, e.value)),
  ].join("\n");

  const lines = Object.keys(t.line)
    .map((n) => `@utility border-${n} {\n  border-style: solid;\n  border-width: var(--line-${n});\n}`)
    .join("\n\n");

  return `/* ${BANNER} */

@theme static {
${theme}
}

@layer theme {
  @media (prefers-color-scheme: dark) {
    :root {
${colorVars(t, "dark", "      ")}
    }
  }

  /* A region may ask for one map whatever the device prefers. */
  [data-theme="light"] {
${colorVars(t, "light", "    ")}
  }
  [data-theme="dark"] {
${colorVars(t, "dark", "    ")}
  }
}

@layer base {
  html,
  [data-theme] {
    background-color: var(--color-page);
    color: var(--color-ink);
    font-family: var(--font-sans);
  }

  :focus-visible {
    outline: var(--line-ring) solid var(--color-focus);
    outline-offset: var(--line-ring);
  }
}

${lines}
`;
}

/**
 * The same tokens in the W3C Design Tokens format (2025.10), for Figma and other tools. Our own
 * fields (the dark value, the surfaces an ink may sit on) ride in `$extensions`.
 */
export function renderJson(t: Tokens): string {
  const rgb = (hex: string) => ({
    colorSpace: "srgb",
    components: [1, 3, 5].map((i) => Number((parseInt(hex.slice(i, i + 2), 16) / 255).toFixed(4))),
    alpha: hex.length === 9 ? Number((parseInt(hex.slice(7, 9), 16) / 255).toFixed(4)) : 1,
    hex: hex.slice(0, 7),
  });
  const dim = (value: string, unit: "px" | "ms" = "px") => ({ value: parseFloat(value), unit });
  const group = <T extends { job: string }>(entries: Record<string, T>, $type: string, value: (x: T) => unknown) =>
    Object.fromEntries(
      Object.entries(entries).map(([n, x]) => [n, { $type, $value: value(x), $description: x.job }]),
    );

  const out = {
    $description: BANNER,
    color: Object.fromEntries(
      Object.entries(t.color).map(([n, c]) => [
        n,
        {
          $type: "color",
          $value: rgb(t.palette[c.light]!),
          $description: c.job,
          $extensions: {
            "com.niceproblems.ds": { dark: rgb(t.palette[c.dark]!), ...(c.on ? { on: c.on } : {}) },
          },
        },
      ]),
    ),
    font: group(t.font, "fontFamily", (f) => f.stack.split(",").map((s) => s.trim().replace(/^"|"$/g, ""))),
    text: Object.fromEntries(
      Object.entries(t.text).map(([n, s]) => [
        n,
        {
          $type: "typography",
          $value: {
            fontFamily: "{font.sans}",
            fontSize: dim(s.size),
            fontWeight: s.weight,
            letterSpacing: { value: parseFloat(s.tracking), unit: "em" },
            lineHeight: Number((parseFloat(s.lineHeight) / parseFloat(s.size)).toFixed(4)),
          },
          $description: s.job,
        },
      ]),
    ),
    space: {
      block: group(t.space.block, "dimension", (s) => dim(s.value)),
      inline: group(t.space.inline, "dimension", (s) => dim(s.value)),
    },
    size: group(t.size, "dimension", (s) => dim(s.value)),
    radius: group(t.radius, "dimension", (s) => dim(s.value)),
    line: group(t.line, "dimension", (s) => dim(s.value)),
    breakpoint: group(t.breakpoint, "dimension", (s) => dim(s.value)),
    duration: group(t.duration, "duration", (d) => dim(d.value, "ms")),
    ease: group(t.ease, "cubicBezier", (e) => e.value.slice(13, -1).split(",").map(Number)),
  };
  return `${JSON.stringify(out, null, 2)}\n`;
}
