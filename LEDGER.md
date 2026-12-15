# Ledger

Where this repo stands on each of the 32 points of the design foundation (`niceproblems-design`,
`rules/system.md`). A project that starts from this reference copies the list and fills in its
own. **held** means a gate or the structure keeps it. **open** means it is not here yet.
**exception** means it is broken on purpose, with the reason.

| #   | Point                                           | State | Note                                                                                                                  |
| --- | ----------------------------------------------- | ----- | --------------------------------------------------------------------------------------------------------------------- |
| 1   | Layers: tokens, components, containers, screens | held  | Three layers; each reads only the one above. Import rules hold the edges.                                             |
| 2   | The library is closed                           | held  | `components/registry.ts` and its test; raw controls refused in pages.                                                 |
| 3   | Lint and a closed schema are the guarantee      | held  | Strict Zod shapes; ESLint config; a planted mistake per rule.                                                         |
| 4   | Code is the source                              | held  | There is no design file. The showcase draws the real components.                                                      |
| 5   | One system on every surface                     | open  | Web only.                                                                                                             |
| 6   | Every surface is in it, with all states         | open  | One surface. Hover and pressed are not drawn.                                                                         |
| 7   | A colour is named for its job                   | held  | Roles only; the palette is sealed inside `tokens/`.                                                                   |
| 8   | Spacing is two axes                             | held  | `block-*` and `inline-*`, each refused on the other axis.                                                             |
| 9   | As few type styles as will do                   | held  | Four: title, body, label, caption.                                                                                    |
| 10  | Three radii at most                             | held  | One: `control`.                                                                                                       |
| 11  | An icon's box is the line height beside it      | open  | No icon component.                                                                                                    |
| 12  | Two levels, one backdrop                        | held  | One `scrim` colour, used by the drawer. No shadow token exists.                                                       |
| 13  | The parent owns the vertical gap                | held  | An outer margin on a child is refused.                                                                                |
| 14  | Space first, a line only deeper down            | held  | By review; no gate can read it.                                                                                       |
| 15  | Motion: two durations, one easing               | held  | `feedback`, `move`, `out`. A bare duration is refused.                                                                |
| 16  | One state model                                 | open  | Focus ring and disabled only. No tint layer for hover and pressed.                                                    |
| 17  | Buttons: primary, secondary, text               | held  | A closed union on `Button`.                                                                                           |
| 18  | Density: fixed or fluid                         | held  | Fixed, as a decision.                                                                                                 |
| 19  | Dark mode                                       | held  | Every colour holds both values; follows the device; a region can ask for one.                                         |
| 20  | A component leaves with its last use            | held  | The registry test fails on a line without a file; an unread palette colour fails. Nothing is marked deprecated today. |
| 21  | One icon component                              | open  | No icons.                                                                                                             |
| 22  | Each component states the rule for its words    | held  | Components hold no text of their own; the app passes every word.                                                      |
| 23  | The brand's own grid                            | open  | One column and a measure. No grid is defined.                                                                         |
| 24  | Images in a few fixed ratios                    | held  | `Picture`, three ratios, each a token.                                                                                |
| 25  | WCAG 2.2 AA is the floor                        | held  | Contrast computed for every declared pair. Not yet read with a screen reader.                                         |
| 26  | Everything named for its job                    | held  | By the job sentence and review. The schema cannot tell a hue word from a job word.                                    |
| 27  | Every input through one field component         | open  | Text inputs only. No select, checkbox or radio.                                                                       |
| 28  | Feedback is three components                    | open  | The inline error on a field only.                                                                                     |
| 29  | Loading is two components                       | open  | The picture frame holds its size; nothing else.                                                                       |
| 30  | Four containers above the page                  | open  | One of four: the drawer.                                                                                              |
| 31  | Width is bounded where stretching hurts         | held  | `size-measure` and `size-page`.                                                                                       |
| 32  | Ready for any language                          | open  | No text in components. The drawer is pinned to the right, not to the end.                                             |

21 held, 11 open, 0 exceptions.
