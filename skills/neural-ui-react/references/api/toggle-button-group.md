# ToggleButtonGroup · React 1.0.0

`import { ToggleButtonGroup } from "@neural-ui/react/toggle-button-group";`

## ToggleButtonGroup

- `value` — `string | undefined`
- `defaultValue` — `string | undefined`
- `onValueChange` — `((value: string) => void) | undefined`
- `items` (required) — `readonly string[]`
- `disabledItems` — `readonly string[] | undefined`
- `renderItem` — `((item: string) => React.ReactNode) | undefined`
- `label` (required) — `string`
- `mode` — `"multiple" | "single" | undefined`
- `selectedValues` — `readonly string[] | undefined`
- `defaultSelectedValues` — `readonly string[] | undefined`
- `onSelectedValuesChange` — `((values: readonly string[]) => void) | undefined`
- `size` — `"sm" | "md" | "lg" | undefined`
- `readOnly` — `boolean | undefined`
- `disabled` — `boolean | undefined`
- `required` — `boolean | undefined`
- `deselectable` — `boolean | undefined`
- `invalid` — `boolean | undefined`
