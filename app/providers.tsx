"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { LinkSlot } from "@/components/link-slot";

/** The one place the framework meets the components: the app hands them its own link. */
export function Providers({ children }: { children: ReactNode }) {
  return <LinkSlot link={Link}>{children}</LinkSlot>;
}
