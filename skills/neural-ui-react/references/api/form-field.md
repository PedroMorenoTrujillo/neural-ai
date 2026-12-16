# FormField · React 1.0.0

`import { FormField } from "@neural-ui/react/form-field";`

## FormField

- `id` — `string | undefined`
- `forId` — `string | undefined`
- `size` — `"sm" | "md" | "lg" | undefined`
- `label` (required) — `string`
- `prefix` — `ReactNode`
- `suffix` — `ReactNode`
- `error` — `string | undefined`
- `hint` — `string | undefined`
- `children` (required) — `(attrs: { id: string; "aria-describedby"?: string; "aria-invalid"?: boolean; }) => ReactNode`
