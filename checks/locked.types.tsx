/**
 * Components are locked, and this file is the proof.
 *
 * It is never run. The type checker reads it: each line marked @ts-expect-error MUST be an error.
 * If someone adds `className` or `style` to a component, or opens a variant to any string, the
 * line under the mark stops being an error, the mark itself becomes one, and `npm run typecheck`
 * fails. The first block is the control: correct use has to keep compiling.
 */
import { Button } from "@/components/button";
import { Drawer } from "@/components/drawer";
import { Field } from "@/components/field";
import { Picture } from "@/components/picture";
import { Text } from "@/components/text";

export const allowed = (
  <>
    <Text as="h1" variant="title">
      ok
    </Text>
    <Button variant="primary">ok</Button>
    <Field label="ok" />
    <Picture src="/a.jpg" alt="" ratio="portrait" />
    <Drawer open onClose={() => {}} title="ok" closeLabel="ok">
      ok
    </Drawer>
  </>
);

export const refused = (
  <>
    {/* @ts-expect-error a component is not restyled from outside */}
    <Text as="p" className="text-danger">
      no
    </Text>
    {/* @ts-expect-error a component is not restyled from outside */}
    <Text as="p" style={{ color: "red" }}>
      no
    </Text>
    {/* @ts-expect-error the element is a decision: there is no default */}
    <Text variant="title">no</Text>
    {/* @ts-expect-error a look that is not a type token */}
    <Text as="p" variant="huge">
      no
    </Text>
    {/* @ts-expect-error a component is not restyled from outside */}
    <Button className="bg-danger">no</Button>
    {/* @ts-expect-error a component is not restyled from outside */}
    <Button style={{ color: "red" }}>no</Button>
    {/* @ts-expect-error a look outside the closed set */}
    <Button variant="ghost">no</Button>
    {/* @ts-expect-error a component is not restyled from outside */}
    <Field label="no" className="bg-danger" />
    {/* @ts-expect-error a ratio that is not a token */}
    <Picture src="/a.jpg" alt="" ratio="4/5" />
    {/* @ts-expect-error alt is a decision, never left out */}
    <Picture src="/a.jpg" ratio="portrait" />
    {/* @ts-expect-error a component is not restyled from outside */}
    <Drawer open onClose={() => {}} title="no" closeLabel="no" className="bg-danger">
      no
    </Drawer>
  </>
);
