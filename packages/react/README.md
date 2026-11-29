# @afluem/react

React components for the Afluem console: Base UI for behavior, the `af-*`
classes of `@afluem/ui` for every pixel.

```tsx
import "@afluem/tokens/tokens.css";
import "@afluem/ui/components.css";
import { AppShell, CommandMenu, ShortcutsProvider, ToastProvider } from "@afluem/react";
```

Wrap the app in `ShortcutsProvider` (G keys, Cmd K, `?` and the off switch)
and `ToastProvider`. Each component is also a subpath, such as
`@afluem/react/dialog`.

Rules and conventions: [design.md](../../design.md), section React.
Stories: the React group of the [Storybook](https://afluem.github.io/design-system/).

```
pnpm --filter @afluem/react test        # Vitest, jsdom and Testing Library
pnpm --filter @afluem/react typecheck   # tsc --noEmit
```
