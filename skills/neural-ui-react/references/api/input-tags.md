# InputTags · React 1.0.3

`import { InputTags } from "@neural-ui/react/input-tags";`

## InputTags

- `value` — `readonly string[] | undefined`
- `defaultValue` — `readonly string[] | undefined`
- `onValueChange` — `((value: readonly string[]) => void) | undefined`
- `label` (required) — `string`
- `inputId` — `string | undefined`
- `name` — `string | undefined`
- `autoComplete` — `string | undefined`
- `autoFocus` — `boolean | undefined`
- `tabIndex` — `number | undefined`
- `ariaLabel` — `string | undefined`
- `describedBy` — `string | undefined`
- `labelledBy` — `string | undefined`
- `ariaRequired` — `boolean | undefined`
- `required` — `boolean | undefined`
- `invalid` — `boolean | undefined`
- `allowDuplicates` — `boolean | undefined`
- `addOnBlur` — `boolean | undefined`
- `autoOptionFocus` — `boolean | undefined`
- `completeOnFocus` — `boolean | undefined`
- `focusOnHover` — `boolean | undefined`
- `loading` — `boolean | undefined`
- `minLength` — `number | undefined`
- `maxLength` — `number | undefined`
- `minQueryLength` — `number | undefined`
- `delay` — `number | undefined`
- `scrollHeight` — `string | undefined`
- `title` — `string | undefined`
- `variant` — `"outline" | "solid" | undefined`
- `fluid` — `boolean | undefined`
- `size` — `"sm" | "md" | "lg" | undefined`
- `placeholder` — `string | undefined`
- `removeLabel` — `string | undefined`
- `suggestions` — `readonly string[] | undefined`
- `groupBy` — `((item: string) => string) | undefined`
- `hint` — `string | undefined`
- `emptyLabel` — `string | undefined`
- `slots` — `{ header?: React.ReactNode; footer?: React.ReactNode; item?: (item: string) => React.ReactNode; option?: (item: string) => React.ReactNode; group?: (name: string) => React.ReactNode; removeIcon?: React.ReactNode; } | undefined`
- `disabled` — `boolean | undefined`
- `readOnly` — `boolean | undefined`
- `maxTags` — `number | undefined`
- `onPasteResult` — `((result: { added: string[]; skipped: string[]; }) => void) | undefined`
