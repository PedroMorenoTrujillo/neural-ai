# JsonEditor · React 1.0.0

`import { JsonEditor } from "@neural-ui/react/json-editor";`

## JsonEditor

- `value` — `string | undefined`
- `defaultValue` — `string | undefined`
- `onValueChange` — `((value: string) => void) | undefined`
- `label` (required) — `string`
- `rows` — `number | undefined`
- `readOnly` — `boolean | undefined`
- `error` — `string | undefined`
- `formatLabel` — `string | undefined`
- `applyLabel` — `string | undefined`
- `cancelLabel` — `string | undefined`
- `documentLabel` — `string | undefined`
- `upLabel` — `string | undefined`
- `validate` — `((document: unknown) => string | null) | undefined`
- `onCommit` — `((document: unknown) => void) | undefined`
