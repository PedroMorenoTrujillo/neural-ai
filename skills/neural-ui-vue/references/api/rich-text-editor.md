# NeuRichTextEditor · Vue UI 1.0.0

`import { NeuRichTextEditor } from "@neural-ui/vue"`

[Demo EN](https://ui.neuralui.org/vue/v1/en/components/rich-text-editor) · [Demo ES](https://ui.neuralui.org/vue/v1/es/components/rich-text-editor)

## props

- `label` — `string | undefined`
- `placeholder` — `string | undefined`
- `hint` — `string | undefined`
- `errorMessage` — `string | undefined`
- `size` — `NeuRichTextEditorSize | undefined`
- `minHeight` — `string | undefined`
- `disabled` — `boolean | undefined`
- `readonly` — `boolean | undefined`
- `hidden` — `boolean | undefined`
- `invalid` — `boolean | undefined`
- `pending` — `boolean | undefined`
- `touched` — `boolean | undefined`
- `dirty` — `boolean | undefined`
- `required` — `boolean | undefined`
- `errors` — `readonly unknown[] | undefined`
- `labels` — `Partial<NeuRichTextEditorLabels> | undefined`
- `variables` — `readonly string[] | undefined`
- `variablesLabel` — `string | undefined`
- `variablesAriaLabel` — `string | undefined`
- `maxPastedImageBytes` — `number | undefined`
- `showPreview` — `boolean | undefined`
- `previewLabel` — `string | undefined`
- `editorId` — `string | undefined`
- `value` — `string | undefined`

## events

- `touch` — `(() => any) | undefined`
- `update:value` — `((value: string) => any) | undefined`
- `valueCommitted` — `((args_0: string) => any) | undefined`
- `imageRejected` — `((args_0: NeuRichTextImageRejectedEvent) => any) | undefined`

## slots

No named slots in the public declaration.
