# NeuInlineEditor · Vue UI 1.0.0

`import { NeuInlineEditor } from "@neural-ui/vue"`

[Demo EN](https://ui.neuralui.org/vue/v1/en/components/inline-editor) · [Demo ES](https://ui.neuralui.org/vue/v1/es/components/inline-editor)

## props

- `type` — `NeuInlineEditorType | undefined`
- `options` — `readonly unknown[] | undefined`
- `size` — `NeuInlineEditorSize | undefined`
- `placeholder` — `string | undefined`
- `emptyLabel` — `string | undefined`
- `editLabel` — `string | undefined`
- `saveLabel` — `string | undefined`
- `cancelLabel` — `string | undefined`
- `disabled` — `boolean | undefined`
- `readonly` — `boolean | undefined`
- `hidden` — `boolean | undefined`
- `invalid` — `boolean | undefined`
- `pending` — `boolean | undefined`
- `touched` — `boolean | undefined`
- `dirty` — `boolean | undefined`
- `required` — `boolean | undefined`
- `errors` — `readonly unknown[] | undefined`
- `ariaDescribedBy` — `string | undefined`
- `startInEdit` — `boolean | undefined`
- `saveOnBlur` — `boolean | undefined`
- `value` — `V | undefined`

## events

- `touch` — `(() => any) | undefined`
- `update:value` — `((value: V) => any) | undefined`
- `editCancel` — `((args_0: V) => any) | undefined`
- `editStart` — `((args_0: V) => any) | undefined`
- `valueCommitted` — `((args_0: NeuInlineEditorValueCommitEvent<V>) => any) | undefined`

## slots

No named slots in the public declaration.
