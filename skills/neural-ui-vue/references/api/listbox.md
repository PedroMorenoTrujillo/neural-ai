# NeuListbox · Vue UI 1.0.0

`import { NeuListbox } from "@neural-ui/vue"`

[Demo EN](https://ui.neuralui.org/vue/v1/en/components/listbox) · [Demo ES](https://ui.neuralui.org/vue/v1/es/components/listbox)

## props

- `id` — `string | null | undefined`
- `options` — `readonly T[] | undefined`
- `groups` — `readonly G[] | undefined`
- `groupConfig` — `NeuOptionGroupConfig<T, G> | null | undefined`
- `label` — `string | undefined`
- `ariaLabel` — `string | undefined`
- `ariaLabelledBy` — `string | null | undefined`
- `ariaDescribedBy` — `string | null | undefined`
- `ariaFilterLabel` — `string | undefined`
- `hint` — `string | undefined`
- `emptyLabel` — `string | undefined`
- `noResultsMessage` — `string | undefined`
- `mode` — `M | undefined`
- `searchable` — `boolean | undefined`
- `searchPlaceholder` — `string | undefined`
- `filterValue` — `string | null | undefined`
- `filterConfig` — `Readonly<NeuOptionFilterConfig<T>> | undefined`
- `disabled` — `boolean | undefined`
- `readonly` — `boolean | undefined`
- `required` — `boolean | undefined`
- `invalid` — `boolean | undefined`
- `hidden` — `boolean | undefined`
- `pending` — `boolean | undefined`
- `touched` — `boolean | undefined`
- `dirty` — `boolean | undefined`
- `errors` — `readonly unknown[] | undefined`
- `name` — `string | undefined`
- `tabindex` — `number | undefined`
- `autoOptionFocus` — `boolean | undefined`
- `selectOnFocus` — `boolean | undefined`
- `focusOnHover` — `boolean | undefined`
- `metaKeySelection` — `boolean | undefined`
- `checkbox` — `boolean | undefined`
- `checkmark` — `boolean | undefined`
- `highlightOnSelect` — `boolean | undefined`
- `showToggleAll` — `boolean | undefined`
- `toggleAllLabel` — `string | undefined`
- `striped` — `boolean | undefined`
- `fluid` — `boolean | undefined`
- `scrollHeight` — `string | undefined`
- `listStyle` — `Record<string, string | number> | null | undefined`
- `listStyleClass` — `string | null | undefined`
- `virtualScroll` — `boolean | undefined`
- `virtualScrollItemSize` — `number | undefined`
- `virtualScrollViewportItems` — `number | undefined`
- `virtualScrollBuffer` — `number | undefined`
- `lazy` — `boolean | undefined`
- `loading` — `boolean | undefined`
- `totalItems` — `number | null | undefined`
- `dataFirst` — `number | undefined`
- `dragdrop` — `boolean | undefined`
- `optionLabel` — `NeuOptionLabelAccessor<T> | null | undefined`
- `optionValue` — `((option: T) => V) | undefined`
- `optionDisabled` — `NeuOptionDisabledAccessor<T> | null | undefined`
- `compareWith` — `((left: V, right: V) => boolean) | undefined`
- `value` — `NeuSelectionValue<V, M> | null | undefined`

## events

- `drop` — `((args_0: NeuListboxDropEvent<T>) => any) | undefined`
- `filterChange` — `((args_0: string) => any) | undefined`
- `dataRequest` — `((args_0: NeuOptionDataRequest) => any) | undefined`
- `optionActivated` — `((args_0: NeuOptionActivatedEvent<T, V>) => any) | undefined`
- `focusEntered` — `((args_0: FocusEvent) => any) | undefined`
- `focusLeft` — `((args_0: FocusEvent) => any) | undefined`
- `touch` — `(() => any) | undefined`
- `update:value` — `((value: NeuSelectionValue<V, M> | null) => any) | undefined`
- `rangeChange` — `((args_0: NeuViewportRange) => any) | undefined`

## slots

- `header` — `((props: {}) => any) | undefined`
- `filter` — `((props: { $implicit: string; value: string; config: Readonly<NeuOptionFilterConfig<T>>; filter: (value: string) => void; reset: () => void; }) => any) | undefined`
- `group` — `((props: { $implicit: string | G; group: string | G; index: number; label: string; disabled: boolean; }) => any) | undefined`
- `loader` — `((props: { $implicit: number; logicalIndex: number; first: number; end: number; count: number; }) => any) | undefined`
- `indicator` — `((props: { $implicit: boolean; selected: boolean; option: T; value: V; checkbox: boolean; checkmark: boolean; }) => any) | undefined`
- `item` — `((props: { $implicit: T; option: T; index: number; logicalIndex: number; selected: boolean; disabled: boolean; active: boolean; }) => any) | undefined`
- `emptyFilter` — `((props: {}) => any) | undefined`
- `empty` — `((props: {}) => any) | undefined`
- `footer` — `((props: {}) => any) | undefined`
