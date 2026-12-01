# @afluem/email

The emails Afluem sends, in [React Email](https://react.email): the
newsletter frame, its blocks and the starter templates, rendered to the
HTML and the plain text that go out.

```sh
npm install @afluem/email react react-dom
```

```tsx
import { renderNewsletter, STARTERS } from "@afluem/email";

const starter = STARTERS[0];
const { html, text } = await renderNewsletter({
  subject: starter.subject,
  preview: starter.preview,
  brand: {
    name: "Acme",
    logo: "https://example.net/brand/logo.png",
    color: "#2451b3",
    font: "helvetica",
    postalAddress: "100 Example Street, Springfield",
  },
  blocks: starter.blocks,
  topic: "Product updates",
  unsubscribeHref: "https://example.net/unsubscribe/abc",
  preferencesHref: "https://example.net/topics/abc",
});
```

`Newsletter` is the same email as a React element, and `Block` one of its
blocks, for a preview next to the editor. Neutrals come from the `email`
tokens of `@afluem/tokens`; the color, typeface, logo and postal address
come from the brand.

Rules and conventions: [design.md](https://github.com/afluem/design-system/blob/main/design.md), section Email.
Stories: the Email group of the [Storybook](https://afluem.github.io/design-system/).

```
pnpm --filter @afluem/email test        # Vitest on the rendered HTML and text
pnpm --filter @afluem/email typecheck   # tsc --noEmit
```
