# NeuCascadeSelect · Vue UI 1.0.0

`import { NeuCascadeSelect } from "@neural-ui/vue"`

[Demo EN](https://ui.neuralui.org/vue/v1/en/components/cascade-select) · [Demo ES](https://ui.neuralui.org/vue/v1/es/components/cascade-select)

## props

- `options` — `readonly T[] | undefined`
- `optionLabel` — `NeuOptionLabelAccessor<T> | null | undefined`
- `optionValue` — `((option: T) => V) | undefined`
- `compareWith` — `((left: V, right: V) => boolean) | undefined`
- `optionDisabled` — `NeuOptionDisabledAccessor<T> | null | undefined`
- `optionChildren` — `NeuOptionAccessor<T, readonly T[]> | null | undefined`
- `label` — `string | undefined`
- `placeholder` — `string | undefined`
- `rootLabel` — `string | undefined`
- `emptyLabel` — `string | undefined`
- `breadcrumbAriaLabel` — `string | undefined`
- `backAriaLabel` — `string | undefined`
- `clearAriaLabel` — `string | undefined`
- `clearable` — `boolean | undefined`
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
- `optionActivated` — `((args_0: NeuOptionActivatedEvent<T, V>) => any) | undefined`
- `touch` — `(() => any) | undefined`
- `update:value` — `((value: V | null) => any) | undefined`
- `groupChange` — `((args_0: readonly T[]) => any) | undefined`

## slots

- `selected` — `((props: { $implicit: NonNullable<T> | null; }) => any) | undefined`
- `header` — `((props: {}) => any) | undefined`
- `item` — `((props: { $implicit: T; depth: number; hasChildren: boolean; }) => any) | undefined`
- `empty` — `((props: {}) => any) | undefined`
- `footer` — `((props: {}) => any) | undefined`
