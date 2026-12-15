/**
 * The closed shape of a token file.
 *
 * Every object is strict: an unknown key is refused, never ignored. TypeScript reads these shapes
 * as types (see `TokensInput`), so a mistake shows in the editor; Zod reads them again when the
 * tokens are generated, to catch what a type cannot (a hex that is not a colour, a job that is not
 * a sentence).
 */
import { z } from "zod";

/** A name says what a thing is for, in kebab case: `section`, `ink-quiet`. Never a hue or a size. */
const name = z
  .string()
  .regex(/^[a-z][a-z0-9]*(-[a-z0-9]+)*$/, "a name is kebab-case, e.g. ink-quiet");

/** One sentence saying what the token is for. It is the documentation and the showcase text. */
const job = z
  .string()
  .refine((s) => s.trim().split(/\s+/).length >= 4, "a job is a sentence of at least four words")
  .refine((s) => /[.]$/.test(s.trim()), "a job ends with a full stop");

const hex = z
  .string()
  .regex(/^#([0-9a-f]{6}|[0-9a-f]{8})$/, "a palette colour is lowercase #rrggbb or #rrggbbaa");

const px = z.string().regex(/^(0|[0-9]+(\.[0-9]+)?)px$/, "a length is written in px, e.g. 16px");
const ms = z.string().regex(/^[0-9]+ms$/, "a duration is written in ms, e.g. 150ms");
const em = z.string().regex(/^-?(0|[0-9]*\.?[0-9]+em)$/, "tracking is 0 or an em value");
const ratio = z.string().regex(/^[0-9]+ \/ [0-9]+$/, 'a ratio is written "w / h", e.g. "4 / 5"');

const status = z.enum(["active", "deprecated"]).default("active");

/** A colour is named for its job and holds both themes, so the two can never have different names. */
const color = z.strictObject({
  job,
  /** A palette name. */
  light: name,
  /** A palette name. */
  dark: name,
  /** Text colours only: the surface colours this ink may sit on. Contrast is tested for each. */
  on: z.array(name).min(1).optional(),
  status,
});

const length = z.strictObject({ job, value: px, status });

const text = z.strictObject({
  job,
  size: px,
  lineHeight: px,
  weight: z.union([z.literal(400), z.literal(500), z.literal(600), z.literal(700)]),
  tracking: em,
  status,
});

export const Tokens = z.strictObject({
  /** Raw colours. Nothing outside `tokens/` may read them. */
  palette: z.record(name, hex),
  color: z.record(name, color),
  font: z.record(name, z.strictObject({ job, stack: z.string().min(1), status })),
  text: z.record(name, text),
  /** Spacing is two axes, kept apart even when the values match. */
  space: z.strictObject({
    /** Vertical: the gap a parent puts between its children. */
    block: z.record(name, length),
    /** Horizontal: gutters, insets and gaps between things side by side. */
    inline: z.record(name, length),
  }),
  /** Widths and heights with a job: a panel, a measure, a control. */
  size: z.record(name, length),
  radius: z.record(name, length),
  line: z.record(name, length),
  aspect: z.record(name, z.strictObject({ job, value: ratio, status })),
  breakpoint: z.record(name, length),
  duration: z.record(name, z.strictObject({ job, value: ms, status })),
  ease: z.record(name, z.strictObject({ job, value: z.string().regex(/^cubic-bezier\(.+\)$/), status })),
  /**
   * What is handed back after every Tailwind default is removed. Declared on purpose, so `inset-0`
   * exists because this file says so, not because a framework shipped it.
   */
  structural: z.strictObject({
    zero: z.strictObject({ job }),
    transition: z.strictObject({ job, duration: name, ease: name }),
  }),
});

export type Tokens = z.output<typeof Tokens>;

/**
 * What `tokens.ts` is written against. `P` is the set of palette names, so a colour that points at
 * a palette entry that does not exist is a type error in the editor.
 */
export type TokensInput<P extends string> = Omit<z.input<typeof Tokens>, "palette" | "color"> & {
  palette: Record<P, string>;
  color: Record<string, Omit<z.input<typeof color>, "light" | "dark"> & { light: P; dark: P }>;
};
