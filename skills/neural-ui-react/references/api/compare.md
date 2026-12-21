# Compare · React 1.0.3

`import { Compare } from "@neural-ui/react/compare";`

## Compare

- `label` (required) — `string`
- `value` — `number | undefined`
- `defaultValue` — `number | undefined`
- `disabled` — `boolean | undefined`
- `max` — `number | undefined`
- `min` — `number | undefined`
- `step` — `number | undefined`
- `onValueChange` — `((value: number) => void) | undefined`
- `labelledBy` — `string | undefined`
- `orientation` — `"horizontal" | "vertical" | undefined`
- `onValueChangeEnd` — `((value: number) => void) | undefined`
- `before` (required) — `ReactNode`
- `after` (required) — `ReactNode`
- `height` — `import("csstype").Property.Height<string | number> | undefined`
- `slideOnHover` — `boolean | undefined`
- `components` — `{ Item?: typeof CompareItem; Handle?: typeof CompareHandle; Indicator?: typeof CompareIndicator; } | undefined`
- `handle` — `ReactNode`
- `indicator` — `ReactNode`
- `className` — `string | undefined`
