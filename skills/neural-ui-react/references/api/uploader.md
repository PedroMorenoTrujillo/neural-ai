# Uploader · React 1.0.0

`import { Uploader } from "@neural-ui/react/uploader";`

## Uploader

- `inputId` — `string | undefined`
- `requiredLabel` — `string | undefined`
- `size` — `"sm" | "md" | "lg" | undefined`
- `maxFiles` — `number | undefined`
- `allowDuplicates` — `boolean | undefined`
- `readOnly` — `boolean | undefined`
- `required` — `boolean | undefined`
- `invalid` — `boolean | undefined`
- `error` — `string | undefined`
- `clearLabel` — `string | undefined`
- `listLabel` — `string | undefined`
- `retryAriaLabel` — `string | undefined`
- `progressLabel` — `string | undefined`
- `pickerDescription` — `string | undefined`
- `rejectionLabels` — `Partial<Record<"type" | "size" | "duplicate" | "count", string>> | undefined`
- `label` (required) — `string`
- `dropzone` — `boolean | undefined`
- `dropzoneLabel` — `string | undefined`
- `showPickerText` — `boolean | undefined`
- `accept` — `string | undefined`
- `multiple` — `boolean | undefined`
- `maxBytes` — `number | undefined`
- `disabled` — `boolean | undefined`
- `files` — `File[] | undefined`
- `defaultFiles` — `File[] | undefined`
- `renderPreview` — `((file: File) => React.ReactNode) | undefined`
- `onFiles` (required) — `(files: File[]) => void`
- `onReject` — `((files: File[]) => void) | undefined`
- `removeLabel` — `string | undefined`
- `chooseLabel` — `string | undefined`
- `description` — `string | undefined`
- `headline` — `string | undefined`
- `hint` — `string | undefined`
- `failedFiles` — `readonly File[] | undefined`
- `onRetry` — `((file: File) => void) | undefined`
- `retryLabel` — `string | undefined`
- `summary` — `((files: readonly File[]) => string) | undefined`
- `rejectedLabel` — `string | undefined`
- `progress` — `number | undefined`
