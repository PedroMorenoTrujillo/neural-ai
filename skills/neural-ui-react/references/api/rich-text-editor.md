# RichTextEditor · React 1.0.3

`import { RichTextEditor } from "@neural-ui/react/rich-text-editor";`

## RichTextEditor

- `label` (required) — `string`
- `initialText` — `string | undefined`
- `required` — `boolean | undefined`
- `invalid` — `boolean | undefined`
- `variablesLabel` — `string | undefined`
- `variablesAriaLabel` — `string | undefined`
- `maxPastedImageBytes` — `number | undefined`
- `onImageRejected` — `((file: File) => void) | undefined`
- `minHeight` — `import("csstype").Property.MinHeight<string | number> | undefined`
- `hint` — `string | undefined`
- `error` — `string | undefined`
- `preview` — `import("react").ReactNode`
- `previewLabel` — `string | undefined`
- `boldLabel` — `string | undefined`
- `italicLabel` — `string | undefined`
- `labels` — `Partial<{ strong: string; em: string; u: string; ul: string; ol: string; link: string; image: string; imageUrl: string; table: string; clear: string; variables: string; cancel: string; url: string; }> | undefined`
- `variables` — `readonly string[] | undefined`
- `size` — `"sm" | "md" | "lg" | undefined`
- `readOnly` — `boolean | undefined`
- `disabled` — `boolean | undefined`
- `placeholder` — `string | undefined`
- `onTextChange` — `((text: string) => void) | undefined`
- `onHtmlChange` — `((html: string) => void) | undefined`
