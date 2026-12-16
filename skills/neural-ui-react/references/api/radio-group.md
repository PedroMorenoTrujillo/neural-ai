# RadioGroup · React 1.0.0

`import { RadioGroup } from "@neural-ui/react/radio-group";`

## RadioGroup

- `value` — `string | undefined`
- `defaultValue` — `string | undefined`
- `onValueChange` — `((value: string) => void) | undefined`
- `label` (required) — `string`
- `readOnly` — `boolean | undefined`
- `invalid` — `boolean | undefined`
- `direction` — `"row" | "column" | undefined`
- `name` — `string | undefined`
- `required` — `boolean | undefined`
- `options` (required) — `readonly { value: string; label: React.ReactNode; disabled?: boolean; }[]`
