# NeuDateTimeRangeInput · Vue UI 1.0.0

`import { NeuDateTimeRangeInput } from "@neural-ui/vue"`

[Demo EN](https://ui.neuralui.org/vue/v1/en/components/date-time-range-input) · [Demo ES](https://ui.neuralui.org/vue/v1/es/components/date-time-range-input)

## props

- `label` — `string | undefined`
- `startLabel` — `string | undefined`
- `endLabel` — `string | undefined`
- `earliest` — `LocalDateTime | undefined`
- `latest` — `LocalDateTime | undefined`
- `step` — `number | undefined`
- `locale` — `string | null | undefined`
- `floatingLabel` — `boolean | undefined`
- `required` — `boolean | undefined`
- `readonly` — `boolean | undefined`
- `disabled` — `boolean | undefined`
- `hidden` — `boolean | undefined`
- `pending` — `boolean | undefined`
- `invalid` — `boolean | undefined`
- `errors` — `readonly { message?: string; }[] | undefined`
- `errorMessage` — `string | undefined`
- `value` — `LocalDateTimeRange | undefined`

## events

- `touch` — `(() => any) | undefined`
- `update:value` — `((value: LocalDateTimeRange) => any) | undefined`

## slots

No named slots in the public declaration.
