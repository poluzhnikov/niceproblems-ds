/**
 * The tokens: the one source. Everything else (the Tailwind theme, the JSON, the showcase) is
 * generated from this file and cannot drift from it.
 *
 * The values are neutral placeholders. A project replaces the values and keeps the names where the
 * job is the same.
 */
import type { TokensInput } from "./schema";

const palette = {
  white: "#ffffff",
  "grey-50": "#f5f5f5",
  "grey-200": "#d9d9d9",
  "grey-500": "#6b6b6b",
  "grey-800": "#262626",
  "grey-900": "#161616",
  black: "#000000",
  "blue-600": "#1d4ed8",
  "blue-300": "#93b4ff",
  "red-700": "#b42318",
  "red-300": "#ffa198",
  "scrim-40": "#00000066",
  "scrim-60": "#00000099",
} as const;

export const tokens = {
  palette,

  color: {
    page: { job: "The ground every page starts on.", light: "white", dark: "grey-900" },
    panel: { job: "A surface set apart from the page, such as a field or a card.", light: "grey-50", dark: "grey-800" },
    ink: {
      job: "The default colour for text a person reads.",
      light: "black",
      dark: "white",
      on: ["page", "panel"],
    },
    "ink-quiet": {
      job: "Supporting text that sits beside the main text.",
      light: "grey-500",
      dark: "grey-200",
      on: ["page", "panel"],
    },
    line: {
      job: "The hairline between two things when space alone is not enough.",
      light: "grey-200",
      dark: "grey-500",
    },
    accent: { job: "The one action a view most wants taken.", light: "blue-600", dark: "blue-300" },
    "on-accent": {
      job: "Text and icons drawn on the accent fill.",
      light: "white",
      dark: "grey-900",
      on: ["accent"],
    },
    danger: {
      job: "An error message beside the thing that caused it.",
      light: "red-700",
      dark: "red-300",
      on: ["page", "panel"],
    },
    focus: { job: "The ring around whatever the keyboard is on.", light: "blue-600", dark: "blue-300" },
    scrim: { job: "The one backdrop between the page and a layer above it.", light: "scrim-40", dark: "scrim-60" },
  },

  font: {
    sans: {
      job: "The one typeface for everything a person reads.",
      stack: 'system-ui, -apple-system, "Segoe UI", Helvetica, Arial, sans-serif',
    },
  },

  text: {
    title: {
      job: "The name of a page or a layer.",
      size: "24px",
      lineHeight: "32px",
      weight: 600,
      tracking: "-0.01em",
    },
    body: {
      job: "Everything a person reads in running text.",
      size: "16px",
      lineHeight: "24px",
      weight: 400,
      tracking: "0",
    },
    label: {
      job: "The words on a control or above a field.",
      size: "16px",
      lineHeight: "24px",
      weight: 600,
      tracking: "0",
    },
    caption: { job: "A hint or an error under a field.", size: "14px", lineHeight: "20px", weight: 400, tracking: "0" },
  },

  space: {
    block: {
      page: { job: "The gap between the sections of a page.", value: "64px" },
      section: { job: "The gap between the parts of one section.", value: "32px" },
      group: { job: "The gap between things that belong together.", value: "16px" },
      tight: { job: "The gap between a label and what it labels.", value: "8px" },
    },
    inline: {
      margin: { job: "The inset from the edge of the page or a layer.", value: "24px" },
      gutter: { job: "The gap between two things side by side.", value: "16px" },
      tight: { job: "The gap between an icon and its word.", value: "8px" },
    },
  },

  size: {
    control: { job: "The height of anything a person presses or types into.", value: "48px" },
    panel: { job: "The width of a layer that slides over the page.", value: "400px" },
    measure: { job: "The longest a line of running text may be.", value: "640px" },
    page: { job: "The widest a page of content may grow.", value: "1120px" },
  },

  radius: {
    control: { job: "The corner of every control and field.", value: "4px" },
  },

  line: {
    hair: { job: "The weight of every line that separates two things.", value: "1px" },
    ring: { job: "The weight of the focus ring.", value: "2px" },
  },

  aspect: {
    landscape: { job: "A picture that leads a page.", value: "3 / 2" },
    portrait: { job: "A picture of one object.", value: "4 / 5" },
    square: { job: "A picture in a grid of equals.", value: "1 / 1" },
  },

  breakpoint: {
    wide: { job: "The width at which a page gains a second column.", value: "768px" },
  },

  duration: {
    feedback: { job: "A control answering a press or a hover.", value: "150ms" },
    move: { job: "A layer arriving over the page.", value: "250ms" },
  },

  ease: {
    out: { job: "The one curve, for anything that moves.", value: "cubic-bezier(0, 0, 0.2, 1)" },
  },

  structural: {
    zero: { job: "Lets layout say none, as in inset-0 and p-0." },
    transition: { job: "The timing a transition takes when it names none.", duration: "feedback", ease: "out" },
  },
} satisfies TokensInput<keyof typeof palette>;
