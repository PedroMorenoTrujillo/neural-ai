# NeuSignaturePad · Vue UI 1.0.0

`import { NeuSignaturePad } from "@neural-ui/vue"`

[Demo EN](https://ui.neuralui.org/vue/v1/en/components/signature-pad) · [Demo ES](https://ui.neuralui.org/vue/v1/es/components/signature-pad)

## props

- `disabled` — `boolean | undefined`
- `readonly` — `boolean | undefined`
- `label` — `string | undefined`
- `undoLabel` — `string | undefined`
- `clearLabel` — `string | undefined`
- `value` — `NeuSignature | undefined`

## events

- `touch` — `(() => any) | undefined`
- `update:value` — `((value: NeuSignature) => any) | undefined`

## slots

- `action` — `((props: {}) => any) | undefined`
