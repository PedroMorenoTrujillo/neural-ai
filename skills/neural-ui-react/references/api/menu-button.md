# MenuButton · React 1.0.3

`import { MenuButton } from "@neural-ui/react/menu-button";`

## MenuButton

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
- `onOpenChange` — `((open: boolean) => void) | undefined`
- `disabled` — `boolean | undefined`
- `splitStyle` — `Pick<import("./button.js").ButtonProps, "size" | "variant" | "tone"> | undefined`
- `iconOnly` — `boolean | undefined`
- `triggerContent` — `import("react").ReactNode`
- `showChevron` — `boolean | undefined`
