# niceproblems-ds

A small running reference for a token-based design system.

It is not a package and not a starter kit. Nobody installs it and nothing depends on it. Read it,
run it, break it, then build your own system in your own repo, in your own style. It exists so
that a new project has something concrete to be measured against.

See it running: https://niceproblems-ds.poluzhnikov-vitali.workers.dev

```sh
npm install
npm run dev      # the showcase, at http://localhost:3000
npm run check    # everything a machine holds
```

Node 22.

## The position

1. **Values live in one file.** `tokens/tokens.ts` is the only place a colour, a size or a duration
   is written. The Tailwind theme, the standard JSON and the showcase are generated from it.
2. **A name says what a thing is for.** `ink`, `accent`, `block-section`. Never a hue, a size or a
   step on a scale. Every token carries one sentence saying its job.
3. **What a machine can check, a machine checks.** Care does not scale and an agent misses things.
   Judgement (is this screen clear, is this hierarchy right) stays with a person.
4. **The library is closed.** A component exists because someone wrote its line in
   `components/registry.ts`. A page cannot draw its own button, heading, input or layer.
5. **Components are locked.** No `className`, no `style`. A new look is a new variant, on purpose.
6. **Behaviour is borrowed, the name is ours.** Focus, Escape, scroll lock and inert pages are hard
   to get right by hand. [Base UI](https://base-ui.com) does them here, inside one file, behind our own
   component. [Radix](https://www.radix-ui.com) fits in the same place: a swap
   changes that one component, the dependency and the import rule, and no page notices. Neither brings any
   styling; every look comes from the tokens.

## The layers

| Layer      | Where         | What it may use                                |
| ---------- | ------------- | ---------------------------------------------- |
| Tokens     | `tokens/`     | raw values                                     |
| Components | `components/` | token classes, the behaviour library (Base UI) |
| Pages      | `app/`        | components, token classes for layout           |

Each layer reads only the one above it. The palette never leaves `tokens/`. The behaviour library
never leaves `components/`.

## What holds it

| What                             | How                                                                                                                                                                          |
| -------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| The token file is valid          | TypeScript in the editor; a closed Zod schema and cross-checks when it is generated (`tokens/schema.ts`, `tokens/registry.ts`)                                               |
| Text is legible                  | Each text colour lists the surfaces it may sit on; contrast is computed for every pair in both themes, AA or the build fails                                                 |
| Generated files match the source | `npm run drift` renders in memory and compares; it never writes                                                                                                              |
| Only tokens can be used          | Every Tailwind default is removed, so `bg-gray-500`, `text-2xl` and `p-4` do not exist. A maintained ESLint plugin asks Tailwind what each class is and refuses unknown ones |
| Space keeps its axis             | `block-*` is vertical, `inline-*` horizontal, `size-*` a width or a height. Using one on the wrong axis is refused                                                           |
| Components stay locked           | Their prop types leave out `className` and `style`. `checks/locked.types.tsx` proves it, with a control                                                                      |
| Pages use components             | Built-in ESLint rules refuse raw `<button>`, `<h1>`, `<input>`, `<img>`, `<dialog>` and `style=` in `app/`                                                                   |
| The library stays hidden         | An import rule: `@base-ui/*` only inside `components/`                                                                                                                       |
| The list of components is true   | A test: the files in `components/` and the lines in the registry are the same set                                                                                            |
| Exceptions stay few              | One line, a rule and a reason. An unused one fails. The count is in `checks/ratchet.json` and only goes down                                                                 |

Every refusal says what to use instead. Every rule has a planted mistake in `checks/rules.test.ts`
that must keep failing, so a guard cannot go quiet unnoticed.

There is no custom lint engine here: under 300 lines across two small checks and one ESLint config. See
`docs/why.md` for what each part replaces and what happened before it existed.

## The five examples

Each is here to teach one thing.

| Component | The lesson                                                                        |
| --------- | --------------------------------------------------------------------------------- |
| `Text`    | `<Text as="h1" variant="title">`: the element and the look are separate decisions |
| `Button`  | A locked component with a closed set of variants                                  |
| `Field`   | One component owns the label, the hint and the error around an input              |
| `Picture` | A token chooses the ratio; the call site never writes a number                    |
| `Drawer`  | Base UI does the behaviour, hidden behind our own name                            |

## Changing something

- **A value:** edit `tokens/tokens.ts`, run `npm run tokens`, commit both. The generated CSS is
  committed, so every value change shows in the diff.
- **A new token:** add it with its job. Say why the existing ones do not cover it.
- **A new component:** write its line in `components/registry.ts` first.
- **An exception:** `// eslint-disable-next-line <rule> -- <why>` on the line, and raise the number
  in `checks/ratchet.json` in the same change.

To see that the system is real, change only the values in `tokens/tokens.ts` to another brand.
The showcase should read as a different brand with no component edited, and `npm run check`
should still pass.

## Left out on purpose

Brand values, page sections, shop parts, icons, a token lock file, a review queue, published
endpoints, governance, design-file sync, visual snapshots. Each is a real need in some project.
None is needed to show the approach, and each is easier to add than to remove.

## Known limits

- **Web only.** One surface. No native app, no mail.
- **Not every state.** Focus and disabled are drawn. Hover and pressed are not: the single state
  layer is still open (`LEDGER.md`, point 16).
- **One overlay of four.** A drawer. No menu, dialog or sheet.
- **The class check reads class attributes and `*_CLASS` maps.** A class string built somewhere
  else is not seen.
- **Focus wraps inside the drawer one frame after the key.** Pressing Tab faster than that got
  past the wrap in an automated test. At typing speed it held.
- **The standard JSON** follows the W3C Design Tokens format (2025.10) as read, and has not been run
  through another tool yet.

`LEDGER.md` lists where this repo stands on each of the 32 points I hold a design system to.

## Licence

MIT. Take what is useful.
