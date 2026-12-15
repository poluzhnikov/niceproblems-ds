"use client";

/**
 * The link a component renders is the app's own. Next has one router link, React Router another;
 * a component that imported either could not be used with the other. So the app hands its link in
 * once, at the root, and every component asks for it here.
 */
import { createContext, useContext, type ComponentType, type ReactNode } from "react";

export type LinkProps = { href: string; className?: string; children: ReactNode };
export type LinkComponent = ComponentType<LinkProps> | "a";

const LinkContext = createContext<LinkComponent>("a");

export function LinkSlot({ link, children }: { link: LinkComponent; children: ReactNode }) {
  return <LinkContext.Provider value={link}>{children}</LinkContext.Provider>;
}

export function useLink(): LinkComponent {
  return useContext(LinkContext);
}
