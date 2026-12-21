# InlineEditor · React 1.0.3

`import { InlineEditor } from "@neural-ui/react/inline-editor";`

## InlineEditor

- `value` — `string | undefined`
- `defaultValue` — `string | undefined`
- `onValueChange` — `((value: string) => void) | undefined`
- `label` (required) — `string`
- `save` — `string | undefined`
- `cancel` — `string | undefined`
- `type` — `"number" | "select" | "textarea" | "text" | "date" | undefined`
- `options` — `readonly Option[] | undefined`
- `multiline` — `boolean | undefined`
- `disabled` — `boolean | undefined`
- `readOnly` — `boolean | undefined`
- `required` — `boolean | undefined`
- `invalid` — `boolean | undefined`
- `startInEdit` — `boolean | undefined`
- `placeholder` — `string | undefined`
- `emptyLabel` — `string | undefined`
- `editLabel` — `string | undefined`
- `saveOnBlur` — `boolean | undefined`
- `size` — `"sm" | "md" | "lg" | undefined`
- `aria-describedby` — `string | undefined`
