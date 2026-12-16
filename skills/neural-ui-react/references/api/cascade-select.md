# CascadeSelect · React 1.0.0

`import { CascadeSelect } from "@neural-ui/react/cascade-select";`

## CascadeSelect

- `value` — `readonly [string, string] | undefined`
- `defaultValue` — `readonly [string, string] | undefined`
- `onValueChange` — `((value: readonly [string, string]) => void) | undefined`
- `groups` (required) — `readonly (Option & { options: readonly Option[]; })[]`
- `labels` (required) — `[string, string]`
- `breadcrumbLabel` — `string | undefined`
- `rootLabel` — `string | undefined`
- `required` — `boolean | undefined`
- `invalid` — `boolean | undefined`
- `label` — `string | undefined`
- `placeholder` — `string | undefined`
- `disabled` — `boolean | undefined`
- `readOnly` — `boolean | undefined`
- `backLabel` — `string | undefined`
- `clearable` — `boolean | undefined`
- `clearLabel` — `string | undefined`
- `emptyLabel` — `string | undefined`
- `slots` — `{ option?: (item: Option) => React.ReactNode; selected?: (item: Option, group: Option) => React.ReactNode; header?: React.ReactNode; footer?: React.ReactNode; empty?: React.ReactNode; } | undefined`
