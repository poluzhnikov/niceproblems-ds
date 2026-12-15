# Why each part is the way it is

For each part: the rule, what went wrong before it existed, and what it replaces. The incidents
are from earlier projects that took other routes.

## Tokens in TypeScript, checked twice

**Rule.** One typed file. TypeScript checks its shape as you type; a closed Zod schema checks its
content when it is generated.

**Before.** Tokens in a CSS file had to be validated by parsing text. Tokens in JSON had no types
and no comments. Hand-written validators and their types were written twice and drifted.

**Why both.** A type can say a field is a string. It cannot say the string is a colour, that a job
is a sentence, or that an ink is legible on its surface. A schema can.

## Light and dark in one entry

**Rule.** A colour holds both values.

**Before.** Two maps with their own keys, and a test to keep them equal. Here the question cannot
arise.

## A job on every token

**Rule.** One sentence, required. Two tokens with the same job are refused.

**Before.** Tokens whose comment could only describe the number. If the job cannot be said, the
token does not belong. The sentence is also the documentation and what an agent reads to choose.

## Surfaces on every text colour

**Rule.** An ink lists what it may sit on. Contrast is computed for each pair, in both themes.

**Before.** A hand-kept list of pairs to test, which nobody extended when a colour was added. A
prompt once shipped at 3.9:1.

## Every Tailwind default removed, a few handed back

**Rule.** `--*: initial`, then `0` and the default transition timing are declared as tokens.

**Before, one way.** Defaults kept, and a lint rule per forbidden family. The rules grew to
thousands of lines and still missed cases: a pattern that ended one character early, a missing
case flag, a shorthand property nobody listed.

**Before, the other way.** Defaults removed and nothing handed back. `inset-0` stopped existing,
so geometry moved into inline styles, and thirteen transitions quietly ran at zero seconds.

**Now.** A class exists only if this repo's token file backs it. What is needed for layout is in
the file like everything else.

## A plugin asks Tailwind, not a pattern

**Rule.** `eslint-plugin-better-tailwindcss` resolves each class against the generated theme.

**Before.** Twice, in two projects, the same check was written by hand: ask Tailwind whether a
class produces CSS. It was the check that found real bugs (a class that never rendered, a variable
that resolved to nothing). It is maintained by someone else now.

## Rules on the axis

**Rule.** `block-*` on vertical utilities, `inline-*` on horizontal ones, `size-*` on widths and
heights. No margin tokens on a child.

**Before.** The split was documented and held by review alone, which means it was not held.

## Locked components, proven by types

**Rule.** Prop types leave out `className` and `style`. A file of deliberate mistakes must keep
failing to compile.

**Before.** Open components, and a lint rule to catch restyling afterwards. The type costs nothing
and cannot be forgotten.

## A closed list

**Rule.** A file in `components/` needs a line in the registry, and the reverse.

**Before, one way.** No list: a component appeared as a file and nobody said what it was for.
**Before, the other way.** A list with a review status. Thirty of fifty-four entries waited for
review in one project and seventy-six in another. A queue nobody empties is not a control.

## Raw elements refused in pages

**Rule.** No `<button>`, `<h1>`, `<input>`, `<img>`, `<dialog>` or `style=` in `app/`.

**Before.** The same drawer written by hand six times across projects, some without moving focus
in, some letting Tab walk into the page behind.

## One library, in one file

**Rule.** `components/drawer.tsx` is the only importer of the behaviour library.

**Why.** The library is a choice that may change. Hidden behind our own component, changing it
touches one file. Base UI is used here; Radix fits behind the same component.

## A drift check that cannot write

**Rule.** Render in memory, compare with disk.

**Before.** A check that regenerated first and compared afterwards. It could never fail.

## No lock file

**Rule.** The generated CSS is committed.

**Before.** A separate snapshot of every value, updated with its own command. In one project it
changed seven times in a day and froze nothing. A committed generated file already shows every
value change in the diff.

## Exceptions with a reason and a count

**Rule.** One line, a rule, a reason. An unused exception fails. One number that only goes down.

**Before.** Exceptions without a count reached 226 in one project. A system with no legal way out
gets its lint switched off instead.

## A planted mistake per rule

**Rule.** `checks/rules.test.ts` breaks each rule once and expects the refusal.

**Before.** Guards that had silently stopped firing: an option the tool accepted and ignored, a
scan that matched no files and passed. A rule is only known to work while its mistake still fails.
