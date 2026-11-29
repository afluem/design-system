# @afluem/ui

Every component of the Afluem design system as plain CSS on the
`@afluem/tokens` variables. No JavaScript and no build step.

```sh
npm install @afluem/ui @afluem/tokens
```

```js
import "@afluem/ui/fonts.css"; // self-hosted fonts
import "@afluem/tokens/tokens.css";
import "@afluem/ui/components.css";
```

```html
<body data-layer="console">
  <button type="button" class="af-button af-button--primary">Save name</button>
</body>
```

An app that orders its cascade with layers imports `@afluem/ui/layered.css`
instead of `components.css` and declares `@layer af, app;`.

Classes and rules: [design.md](https://github.com/afluem/design-system/blob/main/design.md).
Every component, in both themes: the [Storybook](https://afluem.github.io/design-system/).
React components that render these classes: `@afluem/react`.
