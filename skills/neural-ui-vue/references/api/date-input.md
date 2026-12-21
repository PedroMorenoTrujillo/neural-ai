# NeuDateInput · Vue UI 1.0.0

`import { NeuDateInput } from "@neural-ui/vue"`

[Demo EN](https://ui.neuralui.org/vue/v1/en/components/date-input) · [Demo ES](https://ui.neuralui.org/vue/v1/es/components/date-input)

## props

- `mode` — `NeuDateMode | undefined`
- `presentation` — `NeuDatePresentation | undefined`
- `showWeekNumbers` — `boolean | undefined`
- `label` — `string | undefined`
- `hint` — `string | undefined`
- `errorMessage` — `string | undefined`
- `size` — `"sm" | "md" | "lg" | undefined`
- `name` — `string | undefined`
- `inputId` — `string | undefined`
- `ariaLabel` — `string | undefined`
- `ariaDescribedBy` — `string | undefined`
- `min` — `NonNullable<V> | undefined`
- `max` — `NonNullable<V> | undefined`
- `step` — `number | undefined`
- `locale` — `string | null | undefined`
- `disabledDates` — `readonly CivilDate[] | ((date: CivilDate) => boolean) | undefined`
- `showMonthYearPicker` — `boolean | undefined`
- `yearRange` — `number | undefined`
- `placeholder` — `string | undefined`
- `dateFormat` — `"numeric" | "full" | "short" | "medium" | "long" | undefined`
- `floatingLabel` — `boolean | undefined`
- `presets` — `readonly NeuDatePreset[] | undefined`
- `firstDayOfWeek` — `number | undefined`
- `disabled` — `boolean | undefined`
- `readonly` — `boolean | undefined`
- `hidden` — `boolean | undefined`
- `invalid` — `boolean | undefined`
- `pending` — `boolean | undefined`
- `touched` — `boolean | undefined`
- `dirty` — `boolean | undefined`
- `required` — `boolean | undefined`
- `errors` — `readonly unknown[] | undefined`
- `value` — `V | null | undefined`

## events

- `closed` — `(() => any) | undefined`
- `opened` — `(() => any) | undefined`
- `cleared` — `(() => any) | undefined`
- `touch` — `(() => any) | undefined`
- `update:value` — `((value: V | null) => any) | undefined`
- `viewChange` — `((args_0: NeuDateViewChangeEvent) => any) | undefined`

## slots

No named slots in the public declaration.
