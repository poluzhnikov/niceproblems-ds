# Other frameworks

The reference runs on Next.js. The parts that are specific to it are all in `app/`. Everything in
`tokens/`, `components/` and `checks/` is plain React, TypeScript and Tailwind.

## What is Next-specific

- `app/layout.tsx`, `app/page.tsx`, `next.config.ts`.
- `app/providers.tsx`, which hands `next/link` to the components through `LinkSlot`.
- `"use client"` at the top of the interactive components. Other frameworks ignore it.

## Shopify Hydrogen, React Router

- **The link.** Pass the router's own `Link` to `LinkSlot` at the root, mapped from `href` to `to`:

  ```tsx
  const RouterLink = ({ href, ...rest }: LinkProps) => <Link to={href} {...rest} />;
  ```

  A rule already refuses `react-router`, `@remix-run/*` and `@shopify/hydrogen` imports inside
  `components/`, so a component cannot grow a dependency on one of them.

- **React 18.** Hydrogen has shipped on React 18. Two things here assume 19:
  - `Button` receives the `ref` the behaviour library passes when it is used as a close button.
    On React 18 that needs `forwardRef`.
  - Check the library's supported range before choosing it. Base UI lists 17, 18 and 19.

- **Content security policy.** Hydrogen sets one by default, with a nonce. This reference writes
  no inline styles and no inline scripts of its own (a rule refuses `style=`). The behaviour
  library may set inline styles for positioning; Base UI documents a CSP provider for that. It has
  not been tested here.

- **Images.** `Picture` draws a plain `<img>`. In a shop, give it the `srcSet` and `sizes` from
  the platform's image helper, or swap the inner element for the platform's image component. Keep
  the frame and the ratio tokens.

- **Tailwind.** v4 with the Vite plugin in place of the PostCSS one. The generated theme file is
  the same.

## What to carry over

The ideas, not the files: one token source with a job on every token, every default removed, a
closed list of locked components, a library behind your own name, and a planted mistake for every
rule. `LEDGER.md` is the list to measure your own system against.
