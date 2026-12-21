# NeuSelect · Vue UI 1.0.0

`import { NeuSelect } from "@neural-ui/vue"`

[Demo EN](https://ui.neuralui.org/vue/v1/en/components/select) · [Demo ES](https://ui.neuralui.org/vue/v1/es/components/select)

## props

- `options` — `readonly T[] | undefined`
- `groups` — `readonly G[] | undefined`
- `groupConfig` — `NeuOptionGroupConfig<T, G> | null | undefined`
- `optionLabel` — `NeuOptionLabelAccessor<T> | null | undefined`
- `optionValue` — `((option: T) => V) | undefined`
- `optionDisabled` — `NeuOptionDisabledAccessor<T> | null | undefined`
- `compareWith` — `((left: V, right: V) => boolean) | undefined`
- `label` — `string | undefined`
- `placeholder` — `string | undefined`
- `errorMessage` — `string | undefined`
- `hint` — `string | undefined`
- `disabled` — `boolean | undefined`
- `readonly` — `boolean | undefined`
- `required` — `boolean | undefined`
- `invalid` — `boolean | undefined`
- `hidden` — `boolean | undefined`
- `pending` — `boolean | undefined`
- `touched` — `boolean | undefined`
- `dirty` — `boolean | undefined`
- `errors` — `readonly unknown[] | undefined`
- `id` — `string | null | undefined`
- `inputId` — `string | null | undefined`
- `name` — `string | undefined`
- `autocomplete` — `string | null | undefined`
- `autofocus` — `boolean | undefined`
- `tabindex` — `number | undefined`
- `ariaLabel` — `string | null | undefined`
- `ariaLabelledBy` — `string | null | undefined`
- `ariaDescribedBy` — `string | null | undefined`
- `ariaFilterLabel` — `string | undefined`
- `fluid` — `boolean | undefined`
- `variant` — `NeuSelectVariant | undefined`
- `floatingLabel` — `boolean | undefined`
- `size` — `NeuSelectSize | undefined`
- `searchable` — `boolean | undefined`
- `filterValue` — `string | null | undefined`
- `filterConfig` — `Readonly<NeuOptionFilterConfig<T>> | undefined`
- `resetFilterOnHide` — `boolean | undefined`
- `autofocusFilter` — `boolean | undefined`
- `searchPlaceholder` — `string | undefined`
- `loading` — `boolean | undefined`
- `loadingLabel` — `string | undefined`
- `clearable` — `boolean | undefined`
- `checkmark` — `boolean | undefined`
- `mode` — `M | undefined`
- `selectionOptions` — `Readonly<NeuSelectSelectionOptions> | undefined`
- `filterOptions` — `Readonly<NeuSelectFilterOptions> | undefined`
- `open` — `boolean | undefined`
- `virtualScroll` — `boolean | undefined`
- `virtualScrollVisibleItems` — `number | undefined`
- `virtualScrollItemSize` — `number | null | undefined`
- `virtualScrollBuffer` — `number | undefined`
- `lazy` — `boolean | undefined`
- `dataFirst` — `number | undefined`
- `totalItems` — `number | null | undefined`
- `scrollHeight` — `string | undefined`
- `focusOnHover` — `boolean | undefined`
- `selectOnFocus` — `boolean | undefined`
- `autoOptionFocus` — `boolean | undefined`
- `noResultsMessage` — `string | undefined`
- `emptyMessage` — `string | undefined`
- `clearAriaLabel` — `string | undefined`
- `selectAllLabel` — `string | undefined`
- `clearAllLabel` — `string | undefined`
- `value` — `NeuSelectionValue<V, M> | null | undefined`

## events

- `closed` — `(() => any) | undefined`
- `opened` — `(() => any) | undefined`
- `openChange` — `((args_0: boolean) => any) | undefined`
- `filterChange` — `((args_0: string) => any) | undefined`
- `dataRequest` — `((args_0: NeuOptionDataRequest) => any) | undefined`
- `optionActivated` — `((args_0: NeuOptionActivatedEvent<T, V>) => any) | undefined`
- `focusEntered` — `((args_0: FocusEvent) => any) | undefined`
- `focusLeft` — `((args_0: FocusEvent) => any) | undefined`
- `cleared` — `((args_0: NeuSelectClearedEvent) => any) | undefined`
- `touch` — `(() => any) | undefined`
- `update:value` — `((value: NeuSelectionValue<V, M> | null) => any) | undefined`

## slots

- `selected` — `((props: { $implicit: NonNullable<T> | null; option: NonNullable<T> | null; value: NonNullable<V> | null; options: readonly T[]; values: readonly V[]; multiple: boolean; }) => any) | undefined`
- `clearIcon` — `((props: { $implicit: boolean; active: boolean; }) => any) | undefined`
- `loadingIcon` — `((props: {}) => any) | undefined`
- `dropdownIcon` — `((props: { $implicit: boolean; active: boolean; }) => any) | undefined`
- `header` — `((props: {}) => any) | undefined`
- `filter` — `((props: { $implicit: string; value: string; config: Readonly<NeuOptionFilterConfig<T>>; filter: (value: string) => void; reset: () => void; }) => any) | undefined`
- `filterIcon` — `((props: {}) => any) | undefined`
- `group` — `((props: { $implicit: string | G; group: string | G; index: number; label: string; disabled: boolean; }) => any) | undefined`
- `loader` — `((props: { $implicit: number; logicalIndex: number; first: number; end: number; count: number; }) => any) | undefined`
- `item` — `((props: { $implicit: T; option: T; index: number; logicalIndex: number; selected: boolean; disabled: boolean; active: boolean; }) => any) | undefined`
- `emptyFilter` — `((props: {}) => any) | undefined`
- `empty` — `((props: {}) => any) | undefined`
- `footer` — `((props: {}) => any) | undefined`
