"use client";

/**
 * Button: an action, in one of three closed looks.
 *
 * Locked: no `className`, no `style`. `variant` is the only styling choice. With `href` it is a
 * link that looks the same, drawn with the app's own link (see link-slot).
 */
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { useLink } from "./link-slot";

export type ButtonVariant = "primary" | "secondary" | "text";

const BASE_CLASS = "inline-flex items-center justify-center text-label transition-colors disabled:cursor-not-allowed";

const VARIANT_CLASS: Record<ButtonVariant, string> = {
  primary:
    "h-size-control rounded-control bg-accent px-inline-gutter text-on-accent disabled:bg-panel disabled:text-ink-quiet",
  secondary:
    "h-size-control rounded-control border-hair border-ink bg-page px-inline-gutter text-ink disabled:border-line disabled:text-ink-quiet",
  text: "text-ink underline disabled:text-ink-quiet",
};

type Common = {
  /** primary: the one action a view most wants (one per view). secondary: any other. text: inline. */
  variant?: ButtonVariant;
  children: ReactNode;
};

export type ButtonProps =
  | (Common & { href: string })
  | (Common & { href?: undefined } & Omit<ComponentPropsWithoutRef<"button">, "className" | "style" | "children">);

export function Button(props: ButtonProps) {
  const Link = useLink();
  const { variant = "secondary", children } = props;
  const classes = `${BASE_CLASS} ${VARIANT_CLASS[variant]}`;

  if (props.href !== undefined) {
    return (
      <Link href={props.href} className={classes}>
        {children}
      </Link>
    );
  }

  const { variant: _variant, children: _children, href: _href, type = "button", ...rest } = props;
  return (
    <button {...rest} type={type} className={classes}>
      {children}
    </button>
  );
}
