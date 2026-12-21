# NeuAutocomplete · Vue UI 1.0.0

`import { NeuAutocomplete } from "@neural-ui/vue"`

[Demo EN](https://ui.neuralui.org/vue/v1/en/components/autocomplete) · [Demo ES](https://ui.neuralui.org/vue/v1/es/components/autocomplete)

## props

- `options` — `readonly T[] | undefined`
- `suggestions` — `readonly T[] | null | undefined`
- `groups` — `readonly G[] | undefined`
- `groupSuggestions` — `readonly G[] | null | undefined`
- `groupConfig` — `NeuOptionGroupConfig<T, G> | null | undefined`
- `optionLabel` — `NeuOptionLabelAccessor<T> | null | undefined`
- `optionValue` — `NeuOptionValueAccessor<T, V> | null | undefined`
- `optionDisabled` — `NeuOptionDisabledAccessor<T> | null | undefined`
- `compareWith` — `((left: V, right: V) => boolean) | undefined`
- `minQueryLength` — `number | undefined`
- `delay` — `number | undefined`
- `completeOnFocus` — `boolean | undefined`
- `dropdown` — `boolean | undefined`
- `dropdownMode` — `NeuAutocompleteDropdownMode | undefined`
- `mode` — `F | undefined`
- `filterConfig` — `Readonly<NeuOptionFilterConfig<T>> | undefined`
- `autoHighlight` — `boolean | undefined`
- `autoOptionFocus` — `boolean | undefined`
- `selectOnFocus` — `boolean | undefined`
- `focusOnHover` — `boolean | undefined`
- `readonly` — `boolean | undefined`
- `disabled` — `boolean | undefined`
- `loading` — `boolean | undefined`
- `id` — `string | null | undefined`
- `inputId` — `string | null | undefined`
- `name` — `string | undefined`
- `type` — `string | undefined`
- `autocomplete` — `string | undefined`
- `autofocus` — `boolean | undefined`
- `tabindex` — `number | undefined`
- `required` — `boolean | undefined`
- `invalid` — `boolean | undefined`
- `hidden` — `boolean | undefined`
- `pending` — `boolean | undefined`
- `touched` — `boolean | undefined`
- `dirty` — `boolean | undefined`
- `errors` — `readonly unknown[] | undefined`
- `inputSize` — `number | null | undefined`
- `minLength` — `number | undefined`
- `maxLength` — `number | undefined`
- `pattern` — `readonly RegExp[] | undefined`
- `ariaLabel` — `string | null | undefined`
- `ariaLabelledBy` — `string | null | undefined`
- `ariaDescribedBy` — `string | null | undefined`
- `placeholder` — `string | undefined`
- `label` — `string | undefined`
- `hint` — `string | undefined`
- `errorMessage` — `string | undefined`
- `emptyLabel` — `string | undefined`
- `showEmptyMessage` — `boolean | undefined`
- `loadingLabel` — `string | undefined`
- `searchMessage` — `string | null | undefined`
- `emptySelectionMessage` — `string | undefined`
- `selectionMessage` — `string | undefined`
- `dropdownAriaLabel` — `string | undefined`
- `clearAriaLabel` — `string | undefined`
- `listAriaLabel` — `string | undefined`
- `clearable` — `boolean | undefined`
- `floatingLabel` — `boolean | undefined`
- `size` — `NeuAutocompleteSize | undefined`
- `variant` — `NeuAutocompleteVariant | undefined`
- `fluid` — `boolean | undefined`
- `scrollHeight` — `string | undefined`
- `virtualScroll` — `boolean | undefined`
- `virtualScrollVisibleItems` — `number | undefined`
- `virtualScrollItemSize` — `number | null | undefined`
- `virtualScrollBuffer` — `number | undefined`
- `lazy` — `boolean | undefined`
- `dataFirst` — `number | undefined`
- `totalItems` — `number | null | undefined`
- `value` — `NeuAutocompleteValue<V, F> | null | undefined`

## events

- `closed` — `(() => any) | undefined`
- `opened` — `(() => any) | undefined`
- `optionActivated` — `((args_0: NeuOptionActivatedEvent<T, V>) => any) | undefined`
- `focusEntered` — `((args_0: FocusEvent) => any) | undefined`
- `focusLeft` — `((args_0: FocusEvent) => any) | undefined`
- `cleared` — `((args_0: NeuAutocompleteClearEvent<V, F>) => any) | undefined`
- `touch` — `(() => any) | undefined`
- `update:value` — `((value: NeuAutocompleteValue<V, F> | null) => any) | undefined`
- `queryChange` — `((args_0: string) => any) | undefined`
- `suggestionsRequest` — `((args_0: NeuAutocompleteSuggestionsRequest) => any) | undefined`
- `dropdownClick` — `((args_0: NeuAutocompleteDropdownClickEvent) => any) | undefined`
- `inputKeydown` — `((args_0: KeyboardEvent) => any) | undefined`
- `keyUp` — `((args_0: KeyboardEvent) => any) | undefined`

## slots

- `loadingIcon` — `((props: {}) => any) | undefined`
- `clearIcon` — `((props: { $implicit: boolean; active: boolean; }) => any) | undefined`
- `dropdownIcon` — `((props: { $implicit: boolean; active: boolean; }) => any) | undefined`
- `header` — `((props: {}) => any) | undefined`
- `group` — `((props: { $implicit: string | G; group: string | G; index: number; label: string; disabled: boolean; }) => any) | undefined`
- `loader` — `((props: { $implicit: number; logicalIndex: number; first: number; end: number; count: number; }) => any) | undefined`
- `item` — `((props: { label: string; value: V; $implicit: T; option: T; index: number; logicalIndex: number; selected: boolean; disabled: boolean; active: boolean; }) => any) | undefined`
- `empty` — `((props: {}) => any) | undefined`
- `footer` — `((props: {}) => any) | undefined`
