# Toolbar · React 1.0.0

`import { Toolbar } from "@neural-ui/react/toolbar";`

## Toolbar

- `label` (required) — `string`
- `children` — `ReactNode`
- `actions` — `readonly ({ id: string; label: string; disabled?: boolean; icon?: ReactNode; content?: ReactNode; trailing?: ReactNode; shortcut?: string; badge?: string | number; separatorBefore?: boolean; } & { onSelect: () => void; } & { variant?: ButtonVariant; })[] | undefined`
- `maxVisibleActions` — `number | undefined`
- `moreLabel` — `string | undefined`
- `start` — `ReactNode`
- `center` — `ReactNode`
- `end` — `ReactNode`
- `secondary` — `ReactNode`
- `tone` — `Tone | undefined`
- `size` — `Size | undefined`
- `variant` — `"solid" | "ghost" | "soft" | undefined`
- `density` — `"compact" | "normal" | "relaxed" | undefined`
- `bordered` — `boolean | undefined`
- `shadow` — `boolean | undefined`
- `wrap` — `boolean | undefined`
