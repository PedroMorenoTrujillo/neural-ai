# NeuTreeSelect · Vue UI 1.0.0

`import { NeuTreeSelect } from "@neural-ui/vue"`

[Demo EN](https://ui.neuralui.org/vue/v1/en/components/tree-select) · [Demo ES](https://ui.neuralui.org/vue/v1/es/components/tree-select)

## props

- `nodes` — `readonly T[] | undefined`
- `optionLabel` — `NeuOptionLabelAccessor<T> | null | undefined`
- `optionValue` — `NeuOptionValueAccessor<T, V> | null | undefined`
- `optionDisabled` — `NeuOptionDisabledAccessor<T> | null | undefined`
- `optionChildren` — `NeuOptionAccessor<T, readonly T[]> | null | undefined`
- `label` — `string | undefined`
- `placeholder` — `string | undefined`
- `emptyLabel` — `string | undefined`
- `searchPlaceholder` — `string | undefined`
- `searchable` — `boolean | undefined`
- `mode` — `M | undefined`
- `selectionStrategy` — `NeuTreeSelectSelectionStrategy | undefined`
- `expandedKeys` — `readonly V[] | undefined`
- `virtualizationOptions` — `Readonly<NeuTreeSelectVirtualizationOptions> | undefined`
- `clearable` — `boolean | undefined`
- `disabled` — `boolean | undefined`
- `readonly` — `boolean | undefined`
- `touched` — `boolean | undefined`
- `clearLabel` — `string | undefined`
- `value` — `NeuSelectionValue<V, M> | null | undefined`

## events

- `filter` — `((args_0: { query: string; }) => any) | undefined`
- `closed` — `(() => any) | undefined`
- `opened` — `(() => any) | undefined`
- `expandedKeysChange` — `((args_0: readonly V[]) => any) | undefined`
- `cleared` — `(() => any) | undefined`
- `touch` — `(() => any) | undefined`
- `update:value` — `((value: NeuSelectionValue<V, M> | null) => any) | undefined`
- `rangeChange` — `((args_0: NeuViewportRange) => any) | undefined`
- `nodeExpanded` — `((args_0: T) => any) | undefined`
- `nodeCollapsed` — `((args_0: T) => any) | undefined`
- `childrenRequest` — `((args_0: NeuTreeSelectChildrenRequest<V>) => any) | undefined`

## slots

- `selected` — `((props: { $implicit: NonNullable<T>; }) => any) | undefined`
- `header` — `((props: {}) => any) | undefined`
- `node` — `(((props: { $implicit: T; level: number; selected: boolean; toggle: () => void; }) => any) & ((props: { $implicit: T; level: number; selected: boolean; toggle: () => void; }) => any)) | undefined`
- `empty` — `((props: {}) => any) | undefined`
- `footer` — `((props: {}) => any) | undefined`
