/**
 * The closed list. A component exists because it has a line here, with a job.
 *
 * Adding a file to this folder without a line fails the test beside this file, and so does a line
 * without a file. So a new component is always a decision somebody wrote down, and removing one
 * removes its line with it.
 */
export type ComponentEntry = {
  /** The name it is imported by. */
  export: string;
  /** One sentence: what it is for. */
  job: string;
  /** What this example is here to teach. */
  lesson: string;
};

export const components = {
  text: {
    export: "Text",
    job: "Draws every word a person reads, in one of the type styles.",
    lesson: "The element (as) and the look (variant) are two separate decisions.",
  },
  button: {
    export: "Button",
    job: "Starts an action, or goes somewhere while looking like one.",
    lesson: "A locked component: a closed set of variants and no way to restyle it from outside.",
  },
  field: {
    export: "Field",
    job: "Takes one line of typed input, with its label, hint and error.",
    lesson: "One component owns everything around an input, so every form reads the same.",
  },
  picture: {
    export: "Picture",
    job: "Shows an image in a frame that holds its ratio before the file arrives.",
    lesson: "A token chooses the shape; the call site never writes a number.",
  },
  drawer: {
    export: "Drawer",
    job: "Holds a short task in a layer that slides over the page.",
    lesson: "A library does the behaviour, hidden behind our own name.",
  },
  "link-slot": {
    export: "LinkSlot",
    job: "Hands the app's own link to every component that needs one.",
    lesson: "Components import no framework, so they work in Next and in React Router.",
  },
} satisfies Record<string, ComponentEntry>;
