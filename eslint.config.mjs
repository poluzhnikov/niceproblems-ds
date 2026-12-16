/**
 * The rules a machine holds. No custom rule code: one maintained plugin that asks Tailwind what a
 * class is, and ESLint's own built-in rules. Every message says what to use instead.
 */
import tseslint from "typescript-eslint";
import tailwind from "eslint-plugin-better-tailwindcss";

/** Classes Tailwind still knows after every default is removed, and the token that replaces each. */
const RESTRICTED_CLASSES = [
  {
    pattern: "^.*\\[.*$",
    message: "A bracket value goes around the tokens · use a token, or add one to tokens/tokens.ts.",
  },
  {
    pattern: "^(.*:)?-?(z|opacity|duration|delay|outline|outline-offset|ring)-[1-9]\\d*$",
    message: "A bare number is not a token · use a named token (duration-move), or add one to tokens/tokens.ts.",
  },
  { pattern: "^(.*:)?border(-[xytrblse])?(-\\d+)?$", message: "A line has one weight · use border-hair." },
  { pattern: "^(.*:)?rounded(-[a-z]{1,2})?-full$", message: "A corner comes from a token · use rounded-control." },
  {
    pattern: "^(.*:)?aspect-\\d+/\\d+$",
    message: "A ratio comes from a token · use aspect-portrait, aspect-landscape or aspect-square.",
  },
  {
    pattern: "^(.*:)?-?(px|pl|pr|ps|pe|gap-x|space-x|w|min-w|max-w|left|right|start|end|inset-x)-block-.*$",
    message: "block-* is vertical space · use an inline-* token for a horizontal gap.",
  },
  {
    pattern: "^(.*:)?-?(py|pt|pb|gap-y|space-y|h|min-h|max-h|top|bottom|inset-y)-inline-.*$",
    message: "inline-* is horizontal space · use a block-* token for a vertical gap.",
  },
  {
    pattern: "^(.*:)?-?(p|gap|inset)-(block|inline)-.*$",
    message: "This sets both axes with a one-axis token · set each axis: gap-x-inline-* and gap-y-block-*.",
  },
  {
    pattern: "^(.*:)?-?(p[xytrblse]?|gap(-[xy])?|space-[xy]|inset(-[xy])?|top|bottom|left|right)-size-.*$",
    message: "size-* is a width or a height · use a block-* or inline-* token for space.",
  },
  {
    pattern: "^(.*:)?-?m[xytrblse]?-(block|inline|size)-.*$",
    message:
      "A child carries no outer margin · the parent owns the gap: use gap-y-block-* or gap-x-inline-* on the parent.",
  },
];

const NO_INLINE_STYLE = {
  selector: "JSXAttribute[name.name='style']",
  message: "An inline style goes around the tokens · use token classes, or add a variant to the component.",
};

const NO_PALETTE = {
  selector: "MemberExpression[property.name='palette']",
  message: "The palette is sealed inside tokens/ · read a colour by its job: bg-accent, text-ink.",
};

/** What a page may not draw itself, and the component that draws it. */
const RAW_ELEMENTS = [
  ["h1|h2|h3|h4|h5|h6|p|span|label", 'Text goes through one component · use <Text as="…" variant="…">.'],
  ["button|a", "A page does not draw its own control · use <Button> (with href for a link)."],
  ["input|select|textarea", "Every input goes through one component · use <Field>."],
  ["dialog", "A layer over the page is a component · use <Drawer>."],
  ["img", 'Every image goes through one component · use <Picture ratio="…">.'],
].map(([tags, message]) => ({ selector: `JSXOpeningElement[name.name=/^(${tags})$/]`, message }));

const TOKENS_SOURCE = {
  group: ["**/tokens/tokens", "@/tokens/tokens"],
  allowTypeImports: true,
  message:
    'tokens.ts is read through the registry, where it has been checked · import { registry } from "@/tokens/registry".',
};

const LIBRARY = {
  group: ["@base-ui/*", "@base-ui/**"],
  message: 'The behaviour library stays behind our own components · import { Drawer } from "@/components/drawer".',
};

const FRAMEWORK = {
  group: ["next", "next/*", "react-router", "react-router/*", "react-router-dom", "@remix-run/*", "@shopify/hydrogen"],
  message:
    "A component imports no framework, so it runs in any of them · take the app's link from useLink() in link-slot.",
};

export default tseslint.config(
  { ignores: [".next/", "out/", "node_modules/", "next-env.d.ts", "app/tokens.generated.css"] },
  ...tseslint.configs.recommended,
  {
    files: ["**/*.{ts,tsx}"],
    plugins: { "better-tailwindcss": tailwind },
    linterOptions: { reportUnusedDisableDirectives: "error" },
    settings: {
      "better-tailwindcss": {
        entryPoint: "app/globals.css",
        // Class strings kept in a map (VARIANT_CLASS, SWATCH_CLASS) are checked like any other.
        variables: [["^.*_CLASS$", [{ match: "strings" }, { match: "objectValues" }]]],
      },
    },
    rules: {
      "better-tailwindcss/no-unknown-classes": "error",
      "better-tailwindcss/no-restricted-classes": ["error", { restrict: RESTRICTED_CLASSES }],
      "better-tailwindcss/no-duplicate-classes": "error",
      "better-tailwindcss/no-conflicting-classes": "error",
      "no-restricted-syntax": ["error", NO_INLINE_STYLE, NO_PALETTE],
      "@typescript-eslint/no-restricted-imports": ["error", { patterns: [TOKENS_SOURCE, LIBRARY] }],
      "@typescript-eslint/no-unused-vars": ["error", { argsIgnorePattern: "^_", varsIgnorePattern: "^_" }],
    },
  },
  {
    // Pages: everything a person sees is drawn by a component.
    files: ["app/**/*.tsx"],
    rules: { "no-restricted-syntax": ["error", NO_INLINE_STYLE, NO_PALETTE, ...RAW_ELEMENTS] },
  },
  {
    // Components: the one place the library may be used, and no place for a framework.
    files: ["components/**/*.{ts,tsx}"],
    rules: { "@typescript-eslint/no-restricted-imports": ["error", { patterns: [TOKENS_SOURCE, FRAMEWORK] }] },
  },
  {
    // The proof that components are locked plants the mistakes on purpose; the type checker reads it.
    files: ["checks/locked.types.tsx"],
    rules: { "no-restricted-syntax": "off" },
  },
  {
    // The token folder owns the palette and its own source.
    files: ["tokens/**/*.ts"],
    rules: {
      "no-restricted-syntax": "off",
      "@typescript-eslint/no-restricted-imports": "off",
      "@typescript-eslint/no-explicit-any": "off",
    },
  },
);
