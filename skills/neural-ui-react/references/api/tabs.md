# Tabs · React 1.0.0

`import { Tabs } from "@neural-ui/react/tabs";`

## Tabs

- `value` — `string | undefined`
- `defaultValue` — `string | undefined`
- `onValueChange` — `((value: string) => void) | undefined`
- `label` (required) — `string`
- `panel` — `(({ id, labelledBy, active, children, }: { id: string; labelledBy: string; active: boolean; children: ReactNode; }) => import("react").JSX.Element) | undefined`
- `flush` — `boolean | undefined`
- `activation` — `"manual" | "automatic" | undefined`
- `items` (required) — `readonly { id: string; label: ReactNode; disabled?: boolean; badge?: ReactNode; content: ReactNode; }[]`
