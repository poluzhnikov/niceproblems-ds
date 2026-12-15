"use client";

import { useState } from "react";
import { Button } from "@/components/button";
import { Drawer } from "@/components/drawer";
import { Field } from "@/components/field";
import { Picture } from "@/components/picture";
import { Text } from "@/components/text";

export function TextDemo() {
  return (
    <div className="flex flex-col gap-y-block-tight">
      <Text as="h3" variant="title">
        An h3 drawn as a title
      </Text>
      <Text as="h3" variant="label">
        An h3 drawn as a label
      </Text>
      <Text as="p" tone="quiet">
        The element says what it is in the document. The variant says how it looks.
      </Text>
    </div>
  );
}

export function ButtonDemo() {
  return (
    <div className="flex flex-wrap items-center gap-x-inline-gutter gap-y-block-group">
      <Button variant="primary">Primary</Button>
      <Button>Secondary</Button>
      <Button variant="text">Text</Button>
      <Button variant="primary" disabled>
        Disabled
      </Button>
      <Button disabled>Disabled</Button>
      <Button href="#components">A link</Button>
    </div>
  );
}

export function FieldDemo() {
  return (
    <div className="flex max-w-size-panel flex-col gap-y-block-group">
      <Field label="Name" name="name" autoComplete="name" />
      <Field label="Company" name="company" optional="Optional" hint="As it should appear on the invoice." />
      <Field label="Email" name="email" type="email" defaultValue="hello@" error="Enter the whole address." />
      <Field label="Order number" name="order" disabled defaultValue="1042" />
    </div>
  );
}

export function PictureDemo() {
  return (
    <div className="grid max-w-size-measure grid-cols-3 items-start gap-x-inline-gutter">
      <Picture src="/sample.svg" alt="" ratio="landscape" />
      <Picture src="/sample.svg" alt="" ratio="portrait" />
      <Picture src="/sample.svg" alt="" ratio="square" />
    </div>
  );
}

export function DrawerDemo() {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <Button onClick={() => setOpen(true)}>Open the drawer</Button>
      <Drawer open={open} onClose={() => setOpen(false)} title="Delivery" closeLabel="Close">
        <Field label="Street" name="street" autoComplete="street-address" />
        <Field label="Postcode" name="postcode" autoComplete="postal-code" />
        <Button variant="primary" onClick={() => setOpen(false)}>
          Save
        </Button>
      </Drawer>
    </div>
  );
}
