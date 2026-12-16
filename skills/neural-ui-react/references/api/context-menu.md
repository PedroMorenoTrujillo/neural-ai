# ContextMenu · React 1.0.0

`import { ContextMenu } from "@neural-ui/react/context-menu";`

## ContextMenu

- `context` — `boolean | undefined`
- `emptyLabel` — `string | undefined`
- `label` (required) — `string`
- `items` (required) — `readonly import("./menu.js").MenuEntry[]`
- `horizontal` — `boolean | undefined`
- `tiered` — `boolean | undefined`
- `split` — `boolean | undefined`
- `expandedId` — `string | null | undefined`
- `defaultExpandedPath` — `readonly string[] | undefined`
- `onGroupChange` — `((id?: string) => void) | undefined`
- `onClose` — `(() => void) | undefined`
- `children` — `((trigger: ReactNode) => ReactNode) | undefined`
- `triggerContent` — `ReactNode`
- `disabled` — `boolean | undefined`
