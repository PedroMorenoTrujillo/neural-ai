# Dialog · React 1.0.3

`import { Dialog } from "@neural-ui/react/dialog";`

## Dialog

- `className` — `string | undefined`
- `placement` — `"center" | "start" | "end" | "bottom" | undefined`
- `initialFocus` — `import("react").RefObject<HTMLElement | null> | undefined`
- `open` (required) — `boolean`
- `onOpenChange` (required) — `(open: boolean) => void`
- `title` (required) — `string`
- `description` — `string | undefined`
- `children` (required) — `ReactNode`
- `footer` — `ReactNode`
- `closeLabel` — `string | undefined`
- `disableClose` — `boolean | undefined`
- `showCloseButton` — `boolean | undefined`
- `restoreFocus` — `boolean | undefined`
- `draggable` — `boolean | undefined`
- `defaultMaximized` — `boolean | undefined`
- `responsive` — `boolean | undefined`
- `maximizable` — `boolean | undefined`
- `resizable` — `boolean | undefined`
- `resizeLabel` — `string | undefined`
- `maximizeLabel` — `string | undefined`
- `restoreLabel` — `string | undefined`
- `layout` — `"auto" | "viewport" | undefined`
- `size` — `"sm" | "md" | "lg" | "xl" | "full" | undefined`
