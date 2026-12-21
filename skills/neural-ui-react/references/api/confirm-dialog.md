# ConfirmDialog · React 1.0.3

`import { ConfirmDialog } from "@neural-ui/react/confirm-dialog";`

## ConfirmDialog

- `title` (required) — `string`
- `children` (required) — `import("react").ReactNode`
- `size` — `"sm" | "md" | "lg" | "xl" | "full" | undefined`
- `className` — `string | undefined`
- `draggable` — `boolean | undefined`
- `placement` — `"center" | "start" | "end" | "bottom" | undefined`
- `initialFocus` — `import("react").RefObject<HTMLElement | null> | undefined`
- `open` (required) — `boolean`
- `onOpenChange` (required) — `(open: boolean) => void`
- `description` — `string | undefined`
- `closeLabel` — `string | undefined`
- `disableClose` — `boolean | undefined`
- `showCloseButton` — `boolean | undefined`
- `restoreFocus` — `boolean | undefined`
- `defaultMaximized` — `boolean | undefined`
- `responsive` — `boolean | undefined`
- `maximizable` — `boolean | undefined`
- `resizable` — `boolean | undefined`
- `resizeLabel` — `string | undefined`
- `maximizeLabel` — `string | undefined`
- `restoreLabel` — `string | undefined`
- `layout` — `"auto" | "viewport" | undefined`
- `onConfirm` (required) — `() => void`
- `accept` — `string | undefined`
- `cancel` — `string | undefined`
- `acceptVariant` — `"danger" | "primary" | undefined`
