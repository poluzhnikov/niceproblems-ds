/**
 * The showcase. It draws what the two registries hold and nothing else, so it cannot describe a
 * system that is not there. A token or a component added to its registry appears here, or the
 * class maps below stop compiling until it does.
 */
import type { ReactNode } from "react";
import { components } from "@/components/registry";
import { Text } from "@/components/text";
import { colorValue, pairings, registry, THEMES, type Theme } from "@/tokens/registry";
import type { tokens } from "@/tokens/tokens";
import { ButtonDemo, DrawerDemo, FieldDemo, PictureDemo, TextDemo } from "./demos";

type ColorName = keyof typeof tokens.color;
type TextName = keyof typeof tokens.text;

/** Written in full, because Tailwind only makes the classes it can read in the source. */
const SWATCH_CLASS: Record<ColorName, string> = {
  page: "bg-page",
  panel: "bg-panel",
  ink: "bg-ink",
  "ink-quiet": "bg-ink-quiet",
  line: "bg-line",
  accent: "bg-accent",
  "on-accent": "bg-on-accent",
  danger: "bg-danger",
  focus: "bg-focus",
  scrim: "bg-scrim",
};

const BLOCK_CLASS: Record<keyof typeof tokens.space.block, string> = {
  page: "h-block-page",
  section: "h-block-section",
  group: "h-block-group",
  tight: "h-block-tight",
};

const INLINE_CLASS: Record<keyof typeof tokens.space.inline, string> = {
  margin: "w-inline-margin",
  gutter: "w-inline-gutter",
  tight: "w-inline-tight",
};

const DEMO: Record<keyof typeof components, ReactNode> = {
  text: <TextDemo />,
  button: <ButtonDemo />,
  field: <FieldDemo />,
  picture: <PictureDemo />,
  drawer: <DrawerDemo />,
  "link-slot": null,
};

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="flex flex-col gap-y-block-section">
      <Text as="h2" variant="title">
        {title}
      </Text>
      {children}
    </section>
  );
}

function Row({ name, value, job, mark }: { name: string; value: string; job: string; mark?: ReactNode }) {
  return (
    <li className="grid grid-cols-1 items-center gap-x-inline-gutter gap-y-block-tight wide:grid-cols-4">
      <Text as="span" variant="label">
        {name}
      </Text>
      <div className="flex items-center gap-x-inline-tight">
        {mark}
        <Text as="span" variant="caption" tone="quiet">
          {value}
        </Text>
      </div>
      <div className="wide:col-span-2">
        <Text as="span">{job}</Text>
      </div>
    </li>
  );
}

function Colours({ theme }: { theme: Theme }) {
  const pairs = pairings().filter((p) => p.theme === theme);
  return (
    <div data-theme={theme} className="flex flex-col gap-y-block-group px-inline-margin py-block-section">
      <Text as="h3" variant="label">
        {theme}
      </Text>
      <ul className="flex flex-col gap-y-block-group">
        {Object.entries(registry.color).map(([name, c]) => (
          <Row
            key={name}
            name={name}
            value={colorValue(name, theme)}
            job={c.job}
            mark={
              <div
                className={`size-size-control shrink-0 border-hair border-line ${SWATCH_CLASS[name as ColorName]}`}
              />
            }
          />
        ))}
      </ul>
      <ul className="flex flex-col gap-y-block-tight">
        {pairs.map((p) => (
          <li key={`${p.ink}-${p.surface}`}>
            <Text as="span" variant="caption" tone="quiet">
              {p.ink} on {p.surface}: {p.ratio.toFixed(1)}:1
            </Text>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Page() {
  return (
    <main className="mx-auto flex max-w-size-page flex-col gap-y-block-page px-inline-margin py-block-page">
      <header className="flex max-w-size-measure flex-col gap-y-block-group">
        <Text as="h1" variant="title">
          niceproblems-ds
        </Text>
        <Text as="p">
          Everything on this page is drawn from the token file and the component list. Change a value there and it
          changes here.
        </Text>
      </header>

      <Section id="colour" title="Colour">
        <div className="grid grid-cols-1 wide:grid-cols-2">
          {THEMES.map((theme) => (
            <Colours key={theme} theme={theme} />
          ))}
        </div>
      </Section>

      <Section id="type" title="Type">
        <ul className="flex flex-col gap-y-block-group">
          {Object.entries(registry.text).map(([name, s]) => (
            <li key={name} className="flex flex-col gap-y-block-tight">
              <Text as="p" variant={name as TextName}>
                {s.job}
              </Text>
              <Text as="span" variant="caption" tone="quiet">
                {name} · {s.size} / {s.lineHeight} · {s.weight}
              </Text>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="space" title="Space">
        <ul className="flex flex-col gap-y-block-group">
          {Object.entries(registry.space.block).map(([name, s]) => (
            <Row
              key={name}
              name={`block-${name}`}
              value={s.value}
              job={s.job}
              mark={
                <div className={`w-inline-tight shrink-0 bg-ink ${BLOCK_CLASS[name as keyof typeof BLOCK_CLASS]}`} />
              }
            />
          ))}
          {Object.entries(registry.space.inline).map(([name, s]) => (
            <Row
              key={name}
              name={`inline-${name}`}
              value={s.value}
              job={s.job}
              mark={
                <div className={`h-block-tight shrink-0 bg-ink ${INLINE_CLASS[name as keyof typeof INLINE_CLASS]}`} />
              }
            />
          ))}
          {Object.entries(registry.size).map(([name, s]) => (
            <Row key={name} name={`size-${name}`} value={s.value} job={s.job} />
          ))}
        </ul>
      </Section>

      <Section id="components" title="Components">
        <ul className="flex flex-col gap-y-block-page">
          {Object.entries(components).map(([name, entry]) => (
            <li key={name} className="flex flex-col gap-y-block-group">
              <div className="flex max-w-size-measure flex-col gap-y-block-tight">
                <Text as="h3" variant="label">
                  {entry.export}
                </Text>
                <Text as="p">{entry.job}</Text>
                <Text as="p" tone="quiet">
                  {entry.lesson}
                </Text>
              </div>
              {DEMO[name as keyof typeof components]}
            </li>
          ))}
        </ul>
      </Section>
    </main>
  );
}
