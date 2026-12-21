# NeuInput · Vue UI 1.0.0

`import { NeuInput } from "@neural-ui/vue"`

[Demo EN](https://ui.neuralui.org/vue/v1/en/components/input) · [Demo ES](https://ui.neuralui.org/vue/v1/es/components/input)

## props

- `type` — `NeuInputType | undefined`
- `label` — `string | undefined`
- `placeholder` — `string | undefined`
- `floatingLabel` — `boolean | undefined`
- `size` — `"sm" | "md" | "lg" | undefined`
- `hint` — `string | undefined`
- `errorMessage` — `string | undefined`
- `disabled` — `boolean | undefined`
- `readonly` — `boolean | undefined`
- `hidden` — `boolean | undefined`
- `invalid` — `boolean | undefined`
- `pending` — `boolean | undefined`
- `touched` — `boolean | undefined`
- `dirty` — `boolean | undefined`
- `errors` — `readonly unknown[] | undefined`
- `autocomplete` — `string | undefined`
- `startIcon` — `boolean | undefined`
- `endIcon` — `boolean | undefined`
- `icon` — `string | null | undefined`
- `iconPosition` — `"left" | "right" | undefined`
- `inputId` — `string | undefined`
- `name` — `string | undefined`
- `required` — `boolean | undefined`
- `maxLength` — `number | undefined`
- `minLength` — `number | undefined`
- `min` — `string | undefined`
- `max` — `string | undefined`
- `pattern` — `readonly RegExp[] | undefined`
- `value` — `string | undefined`

## events

- `touch` — `(() => any) | undefined`
- `update:value` — `((value: string) => any) | undefined`

## slots

- `start` — `((props: {}) => any) | undefined`
- `end` — `((props: {}) => any) | undefined`
