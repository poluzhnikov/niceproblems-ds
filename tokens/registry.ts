/**
 * The one place tokens are parsed. Generators, tests and the showcase read `registry`, never
 * `tokens.ts` directly, so nothing downstream ever sees a token that was not checked.
 *
 * Zod checks each token on its own. The checks below are the ones that need two tokens at once.
 */
import { AA, contrast, isOpaque } from "./contrast";
import { Tokens } from "./schema";
import { tokens as source } from "./tokens";

export type Theme = "light" | "dark";
export const THEMES: Theme[] = ["light", "dark"];

/** Every problem in a token file, or none. All are collected, so one run shows the whole list. */
export function problemsIn(input: unknown): string[] {
  const parsed = Tokens.safeParse(input);
  if (!parsed.success) {
    return parsed.error.issues.map((i) => `${i.path.join(".") || "tokens"}: ${i.message}`);
  }
  const t = parsed.data;
  const problems: string[] = [];
  const say = (where: string, what: string) => problems.push(`${where}: ${what}`);

  // A colour points at palette entries that exist.
  const read = new Set<string>();
  for (const [name, c] of Object.entries(t.color)) {
    for (const theme of THEMES) {
      if (c[theme] in t.palette) read.add(c[theme]);
      else say(`color.${name}.${theme}`, `"${c[theme]}" is not in the palette`);
    }
  }

  // The palette holds nothing twice and nothing unused.
  const byValue = new Map<string, string>();
  for (const [name, value] of Object.entries(t.palette)) {
    const twin = byValue.get(value);
    if (twin) say(`palette.${name}`, `same colour as palette.${twin}; keep one name per colour`);
    byValue.set(value, name);
    if (!read.has(name)) say(`palette.${name}`, "no colour reads it; remove it with its last use");
  }

  // An ink is legible on every surface it says it may sit on, in both themes.
  for (const [name, c] of Object.entries(t.color)) {
    for (const surface of c.on ?? []) {
      const ground = t.color[surface];
      if (!ground) {
        say(`color.${name}.on`, `"${surface}" is not a colour`);
        continue;
      }
      for (const theme of THEMES) {
        const ink = t.palette[c[theme]];
        const under = t.palette[ground[theme]];
        if (!ink || !under) continue;
        if (!isOpaque(ink) || !isOpaque(under)) {
          say(`color.${name}.on`, `${name} on ${surface} (${theme}) is not opaque, so its contrast cannot be known`);
          continue;
        }
        const ratio = contrast(ink, under);
        if (ratio < AA) {
          say(`color.${name}.on`, `${name} on ${surface} (${theme}) is ${ratio.toFixed(2)}:1; AA needs ${AA}:1`);
        }
      }
    }
  }

  // The default transition names a duration and an ease that exist.
  const { duration, ease } = t.structural.transition;
  if (!(duration in t.duration)) say("structural.transition.duration", `"${duration}" is not a duration`);
  if (!(ease in t.ease)) say("structural.transition.ease", `"${ease}" is not an ease`);

  // One job per token: two tokens with the same job are one token.
  const jobs = new Map<string, string>();
  for (const [path, job] of jobsOf(t)) {
    const twin = jobs.get(job);
    if (twin) say(path, `same job as ${twin}; two tokens with one job are one token`);
    jobs.set(job, path);
  }

  return problems;
}

/** Every token's path and job sentence, in file order. */
export function jobsOf(t: Tokens): [path: string, job: string][] {
  const out: [string, string][] = [];
  const group = (prefix: string, entries: Record<string, { job: string }>) => {
    for (const [name, token] of Object.entries(entries)) out.push([`${prefix}.${name}`, token.job]);
  };
  group("color", t.color);
  group("font", t.font);
  group("text", t.text);
  group("space.block", t.space.block);
  group("space.inline", t.space.inline);
  group("size", t.size);
  group("radius", t.radius);
  group("line", t.line);
  group("aspect", t.aspect);
  group("breakpoint", t.breakpoint);
  group("duration", t.duration);
  group("ease", t.ease);
  group("structural", t.structural);
  return out;
}

export function parseTokens(input: unknown): Tokens {
  const problems = problemsIn(input);
  if (problems.length > 0) {
    throw new Error(`tokens.ts has ${problems.length} problem(s):\n${problems.map((p) => `  ✗ ${p}`).join("\n")}`);
  }
  return Tokens.parse(input);
}

export const registry: Tokens = parseTokens(source);

/** The contrast of every declared ink and surface pair, for the showcase. */
export function pairings(t: Tokens = registry) {
  return Object.entries(t.color).flatMap(([ink, c]) =>
    (c.on ?? []).flatMap((surface) =>
      THEMES.map((theme) => ({
        ink,
        surface,
        theme,
        ratio: contrast(t.palette[c[theme]]!, t.palette[t.color[surface]![theme]]!),
      })),
    ),
  );
}

/** The value a colour resolves to in one theme, for the showcase. Pages never read the palette. */
export function colorValue(name: string, theme: Theme, t: Tokens = registry): string {
  const color = t.color[name];
  return (color && t.palette[color[theme]]) ?? "";
}
