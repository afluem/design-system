# @afluem/react

React components for the Afluem console: Base UI for behavior, the `af-*`
classes of `@afluem/ui` for every pixel.

```sh
npm install @afluem/react @afluem/ui @afluem/tokens
```

```tsx
import "@afluem/ui/fonts.css";
import "@afluem/tokens/tokens.css";
import "@afluem/ui/components.css";
import { AppShell, CommandMenu, ShortcutsProvider, ToastProvider } from "@afluem/react";
```

```html
<body data-layer="console">
```

Dialogs, menus, toasts and the navigation drawer render in a portal on
`body`, so the console layer goes on `html` or `body`, not on a wrapper.

Wrap the app in `ShortcutsProvider` (G keys, Cmd K, `?` and the off switch)
and `ToastProvider`. Give `AppShell` your router's link once
(`renderLink={(props) => <Link {...props} />}`); the sidebar, table rows,
sort headers and pages render through it. Outside the shell, `LinkProvider`
does the same. Each component is also a subpath, such as
`@afluem/react/dialog`.

Components with state start with `"use client"` and render on the server;
`Kbd shortcut="mod+k"` draws Ctrl there and the platform's key after
hydration.

Rules and conventions: [design.md](https://github.com/afluem/design-system/blob/main/design.md), section React.
Stories: the React group of the [Storybook](https://afluem.github.io/design-system/).

```
pnpm --filter @afluem/react test        # Vitest, jsdom and Testing Library
pnpm --filter @afluem/react typecheck   # tsc --noEmit
```
