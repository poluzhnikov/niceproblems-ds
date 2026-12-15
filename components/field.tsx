"use client";

/**
 * Field: every text input goes through here, so the label, the hint, the error and the optional
 * mark are always in the same place and always wired to the input for a screen reader.
 *
 * The label sits above. The hint sits below. An error takes the hint's place, never a second line.
 * A field is required unless it says `optional`, and then it carries the app's own word for that:
 * the component holds no text of its own, so it is ready for any language.
 */
import { useId, type ComponentPropsWithoutRef } from "react";
import { Text } from "./text";

export type FieldProps = Omit<
  ComponentPropsWithoutRef<"input">,
  "className" | "style" | "id" | "required" | "aria-invalid" | "aria-describedby"
> & {
  label: string;
  /** Help that is worth reading twice. Leave it out when the label says enough. */
  hint?: string;
  /** What went wrong, in place of the hint. */
  error?: string;
  /** The app's word for "optional", shown beside the label. Without it the field is required. */
  optional?: string;
};

const INPUT_CLASS =
  "h-size-control w-full rounded-control border-hair border-line bg-panel px-inline-gutter text-body text-ink aria-invalid:border-danger disabled:cursor-not-allowed disabled:text-ink-quiet";

export function Field({ label, hint, error, optional, ...input }: FieldProps) {
  const id = useId();
  const noteId = `${id}-note`;
  const note = error ?? hint;

  return (
    <div className="flex flex-col gap-y-block-tight">
      <div className="flex items-baseline justify-between gap-x-inline-gutter">
        <Text as="label" variant="label" htmlFor={id}>
          {label}
        </Text>
        {optional ? (
          <Text as="span" variant="caption" tone="quiet">
            {optional}
          </Text>
        ) : null}
      </div>
      <input
        {...input}
        id={id}
        required={!optional}
        aria-invalid={error ? true : undefined}
        aria-describedby={note ? noteId : undefined}
        className={INPUT_CLASS}
      />
      {note ? (
        <Text as="p" variant="caption" tone={error ? "danger" : "quiet"} id={noteId}>
          {note}
        </Text>
      ) : null}
    </div>
  );
}
