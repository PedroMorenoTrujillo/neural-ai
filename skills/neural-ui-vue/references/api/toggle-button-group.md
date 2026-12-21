# NeuToggleButtonGroup · Vue UI 1.0.0

`import { NeuToggleButtonGroup } from "@neural-ui/vue"`

[Demo EN](https://ui.neuralui.org/vue/v1/en/components/toggle-button-group) · [Demo ES](https://ui.neuralui.org/vue/v1/es/components/toggle-button-group)

## props

- `options` — `readonly T[] | undefined`
- `optionLabel` — `NeuOptionLabelAccessor<T> | null | undefined`
- `optionValue` — `NeuOptionValueAccessor<T, V> | undefined`
- `optionDisabled` — `NeuOptionDisabledAccessor<T> | null | undefined`
- `compareWith` — `NeuOptionCompareWith<V> | undefined`
- `mode` — `"multiple" | "single" | undefined`
- `deselectable` — `boolean | undefined`
- `size` — `"sm" | "md" | "lg" | undefined`
- `disabled` — `boolean | undefined`
- `readonly` — `boolean | undefined`
- `hidden` — `boolean | undefined`
- `invalid` — `boolean | undefined`
- `pending` — `boolean | undefined`
- `touched` — `boolean | undefined`
- `dirty` — `boolean | undefined`
- `required` — `boolean | undefined`
- `errors` — `readonly unknown[] | undefined`
- `value` — `V | readonly V[] | null | undefined`

## events

- `optionActivated` — `((args_0: NeuOptionActivatedEvent<T, V>) => any) | undefined`
- `touch` — `(() => any) | undefined`
- `update:value` — `((value: V | readonly V[] | null) => any) | undefined`

## slots

- `item` — `((props: { option: T; selected: boolean; }) => any) | undefined`
