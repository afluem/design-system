# @afluem/tokens

The design tokens of the Afluem design system: color, type, space, radius,
shadow and motion, in two themes.

```sh
npm install @afluem/tokens
```

```js
import "@afluem/tokens/tokens.css"; // --af-* variables, light and dark
import { tokens } from "@afluem/tokens"; // resolved values, for SVG and scripts
```

```css
@import "@afluem/tokens/tailwind.css"; /* a Tailwind CSS 4 theme */
```

Dark follows `prefers-color-scheme`, or `data-theme="dark"` on any element.
`data-layer="console"` switches the console scale in `@afluem/ui`; it changes no token. The build checks
every text and ground pair against WCAG and APCA floors.

Rules: [design.md](https://github.com/afluem/design-system/blob/main/design.md).
Every token in use: the [Storybook](https://afluem.github.io/design-system/).
