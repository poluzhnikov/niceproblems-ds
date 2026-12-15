/**
 * Text: the only way type reaches a screen.
 *
 * `as` is the element, chosen for the document (an h1, a p, a label). `variant` is the look, chosen
 * for the eye. They are separate decisions: a page has one h1 whatever size it is drawn at, and a
 * heading deep in a panel may be an h3 that looks like a label.
 *
 * Locked: no `className`, no `style`. A new look is a new variant, added on purpose.
 */
import type { ReactNode } from "react";
import type { tokens } from "@/tokens/tokens";

export type TextTag = "h1" | "h2" | "h3" | "p" | "span" | "label" | "li" | "dt" | "dd" | "legend";
export type TextVariant = keyof typeof tokens.text;
export type TextTone = "ink" | "quiet" | "danger" | "inherit";

/** One class per type token. A token added or removed in tokens.ts is a type error here. */
const VARIANT_CLASS: Record<TextVariant, string> = {
  title: "text-title",
  body: "text-body",
  label: "text-label",
  caption: "text-caption",
};

const TONE_CLASS: Record<TextTone, string> = {
  ink: "text-ink",
  quiet: "text-ink-quiet",
  danger: "text-danger",
  inherit: "",
};

export type TextProps = {
  /** The element. Required: there is no default, because the document's structure is a decision. */
  as: TextTag;
  /** The look. Defaults to running text. */
  variant?: TextVariant;
  /** The colour, by job. `inherit` takes the colour of what it sits in (a button's label). */
  tone?: TextTone;
  children: ReactNode;
  id?: string;
  /** For `as="label"`. */
  htmlFor?: string;
};

export function Text({ as: Tag, variant = "body", tone = "ink", children, id, htmlFor }: TextProps) {
  return (
    <Tag id={id} {...(htmlFor ? { htmlFor } : {})} className={`${VARIANT_CLASS[variant]} ${TONE_CLASS[tone]}`.trim()}>
      {children}
    </Tag>
  );
}
