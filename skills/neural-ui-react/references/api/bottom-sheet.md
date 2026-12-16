# BottomSheet · React 1.0.0

`import { BottomSheet } from "@neural-ui/react/bottom-sheet";`

## BottomSheet

- `footer` — `import("react").ReactNode`
- `title` (required) — `string`
- `children` (required) — `import("react").ReactNode`
- `size` — `"sm" | "md" | "lg" | "xl" | "full" | undefined`
- `className` — `string | undefined`
- `draggable` — `boolean | undefined`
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
- `backdrop` — `boolean | undefined`
- `ariaLabel` — `string | undefined`
