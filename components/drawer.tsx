"use client";

/**
 * Drawer: a short task in a layer that slides over the page.
 *
 * The behaviour is Base UI's: focus moves in and stays in, Escape and a press on the backdrop
 * close it, the page behind is inert and does not scroll, and focus returns to what opened it.
 * That is the part worth not writing by hand. The name, the look and the words are ours.
 *
 * This is the only file that imports the library. A page imports `Drawer`; a rule refuses the
 * library anywhere else, so replacing it later means changing this file and nothing more.
 */
import { Dialog } from "@base-ui/react/dialog";
import type { ReactNode } from "react";
import { Button } from "./button";
import { Text } from "./text";

export type DrawerProps = {
  open: boolean;
  onClose: () => void;
  /** The layer's name: drawn at its top and read out when it opens. */
  title: string;
  /** The app's word for the close button. The component holds no text of its own. */
  closeLabel: string;
  children: ReactNode;
};

export function Drawer({ open, onClose, title, closeLabel, children }: DrawerProps) {
  return (
    <Dialog.Root open={open} onOpenChange={(next) => (next ? undefined : onClose())}>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 bg-scrim transition-opacity duration-move data-ending-style:opacity-0 data-starting-style:opacity-0" />
        <Dialog.Popup className="fixed inset-y-0 right-0 flex w-size-panel max-w-full flex-col gap-y-block-section overflow-y-auto bg-page px-inline-margin py-block-section transition-transform duration-move data-ending-style:translate-x-full data-starting-style:translate-x-full">
          <div className="flex items-center justify-between gap-x-inline-gutter">
            <Dialog.Title
              render={
                <Text as="h2" variant="title">
                  {title}
                </Text>
              }
            />
            <Dialog.Close render={<Button variant="text">{closeLabel}</Button>} />
          </div>
          {children}
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
