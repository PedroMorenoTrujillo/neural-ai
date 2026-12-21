# FilterBuilder · React 1.0.3

`import { FilterBuilder } from "@neural-ui/react/filter-builder";`

## FilterBuilder

- `value` — `readonly FilterRule[] | undefined`
- `defaultValue` — `readonly FilterRule[] | undefined`
- `onValueChange` — `((value: readonly FilterRule[]) => void) | undefined`
- `readOnly` — `boolean | undefined`
- `fields` (required) — `readonly string[]`
- `renderEditor` — `((rule: FilterRule, update: (value: string) => void, readOnly: boolean) => React.ReactNode) | undefined`
- `add` — `string | undefined`
- `remove` — `string | undefined`
- `locale` — `"es" | "en" | undefined`
- `label` — `string | undefined`
- `expression` — `FilterGroup | undefined`
- `onExpressionChange` — `((value: FilterGroup) => void) | undefined`
- `maxDepth` — `number | undefined`
