# CommandPalette · React 1.0.3

`import { CommandPalette } from "@neural-ui/react/command-palette";`

## CommandPalette

- `label` (required) — `string`
- `shortcut` — `boolean | undefined`
- `items` (required) — `readonly ({ id: string; label: string; disabled?: boolean; icon?: import("react").ReactNode; content?: import("react").ReactNode; trailing?: import("react").ReactNode; shortcut?: string; badge?: string | number; separatorBefore?: boolean; } & { onSelect: () => void; } & { group?: string; description?: string; })[]`
- `locale` — `"es" | "en" | undefined`
- `closeLabel` — `string | undefined`
