# NeuRadioGroup · Vue UI 1.0.0

`import { NeuRadioGroup } from "@neural-ui/vue"`

[Demo EN](https://ui.neuralui.org/vue/v1/en/components/radio-group) · [Demo ES](https://ui.neuralui.org/vue/v1/es/components/radio-group)

## props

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
- `direction` — `"row" | "column" | undefined`
- `ariaLabel` — `string | undefined`
- `compareWith` — `Comparator | undefined`
- `value` — `{} | null | undefined`

## events

- `touch` — `(() => any) | undefined`
- `update:value` — `((value: {} | null) => any) | undefined`

## slots

- `default` — `((props: {}) => any) | undefined`
