# NeuNumberInput · Vue UI 1.0.0

`import { NeuNumberInput } from "@neural-ui/vue"`

[Demo EN](https://ui.neuralui.org/vue/v1/en/components/number-input) · [Demo ES](https://ui.neuralui.org/vue/v1/es/components/number-input)

## props

- `inputId` — `string | undefined`
- `min` — `number | undefined`
- `max` — `number | undefined`
- `step` — `number | undefined`
- `formatOptions` — `NeuNumberInputFormatOptions | undefined`
- `layout` — `NeuNumberInputLayout | undefined`
- `label` — `string | undefined`
- `ariaLabel` — `string | undefined`
- `ariaLabelledBy` — `string | undefined`
- `ariaDescribedBy` — `string | undefined`
- `decrementLabel` — `string | undefined`
- `incrementLabel` — `string | undefined`
- `floatingLabel` — `boolean | undefined`
- `size` — `"sm" | "md" | "lg" | undefined`
- `name` — `string | undefined`
- `disabled` — `boolean | undefined`
- `readonly` — `boolean | undefined`
- `hidden` — `boolean | undefined`
- `invalid` — `boolean | undefined`
- `pending` — `boolean | undefined`
- `touched` — `boolean | undefined`
- `dirty` — `boolean | undefined`
- `required` — `boolean | undefined`
- `errors` — `readonly unknown[] | undefined`
- `value` — `number | null | undefined`

## events

- `touch` — `(() => any) | undefined`
- `update:value` — `((value: number | null) => any) | undefined`
- `inputDetail` — `((args_0: NeuNumberInputDetail) => any) | undefined`

## slots

No named slots in the public declaration.
