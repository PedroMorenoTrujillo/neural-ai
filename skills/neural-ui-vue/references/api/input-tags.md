# NeuInputTags · Vue UI 1.0.0

`import { NeuInputTags } from "@neural-ui/vue"`

[Demo EN](https://ui.neuralui.org/vue/v1/en/components/input-tags) · [Demo ES](https://ui.neuralui.org/vue/v1/es/components/input-tags)

## props

- `options` — `readonly T[] | undefined`
- `groups` — `readonly NeuInputTagsGroup<T>[] | undefined`
- `optionLabel` — `NeuOptionLabelAccessor<T> | null | undefined`
- `optionValue` — `NeuOptionValueAccessor<T, V> | null | undefined`
- `optionDisabled` — `NeuOptionDisabledAccessor<T> | null | undefined`
- `compareWith` — `NeuOptionCompareWith<V> | undefined`
- `textValue` — `((text: string) => V | null | undefined) | null | undefined`
- `normalizeToken` — `((text: string) => string) | undefined`
- `separators` — `readonly string[] | undefined`
- `allowDuplicates` — `boolean | undefined`
- `maxItems` — `number | null | undefined`
- `commitOnBlur` — `boolean | undefined`
- `typeahead` — `boolean | undefined`
- `delay` — `number | undefined`
- `minQueryLength` — `number | undefined`
- `completeOnFocus` — `boolean | undefined`
- `autoOptionFocus` — `boolean | undefined`
- `focusOnHover` — `boolean | undefined`
- `loading` — `boolean | undefined`
- `label` — `string | undefined`
- `hint` — `string | undefined`
- `placeholder` — `string | undefined`
- `removeLabel` — `string | undefined`
- `emptyMessage` — `string | undefined`
- `scrollHeight` — `string | undefined`
- `disabled` — `boolean | undefined`
- `readonly` — `boolean | undefined`
- `hidden` — `boolean | undefined`
- `invalid` — `boolean | undefined`
- `pending` — `boolean | undefined`
- `touched` — `boolean | undefined`
- `dirty` — `boolean | undefined`
- `required` — `boolean | undefined`
- `errors` — `readonly unknown[] | undefined`
- `autofocus` — `boolean | undefined`
- `tabindex` — `number | null | undefined`
- `inputId` — `string | undefined`
- `name` — `string | undefined`
- `autocomplete` — `string | undefined`
- `title` — `string | undefined`
- `minlength` — `number | null | undefined`
- `maxlength` — `number | null | undefined`
- `ariaLabel` — `string | undefined`
- `ariaLabelledBy` — `string | undefined`
- `ariaDescribedBy` — `string | undefined`
- `ariaRequired` — `boolean | undefined`
- `size` — `"sm" | "md" | "lg" | undefined`
- `variant` — `"outline" | "solid" | undefined`
- `fluid` — `boolean | undefined`
- `value` — `readonly V[] | undefined`

## events

- `closed` — `(() => any) | undefined`
- `opened` — `(() => any) | undefined`
- `optionActivated` — `((args_0: NeuOptionActivatedEvent<T, V>) => any) | undefined`
- `focusEntered` — `((args_0: FocusEvent) => any) | undefined`
- `focusLeft` — `((args_0: FocusEvent) => any) | undefined`
- `cleared` — `((args_0: NeuInputTagsClearedEvent<V>) => any) | undefined`
- `touch` — `(() => any) | undefined`
- `update:value` — `((value: readonly V[]) => any) | undefined`
- `pasteResult` — `((args_0: NeuInputTagsPasteResult<V>) => any) | undefined`
- `suggestionsRequest` — `((args_0: NeuOptionDataRequest) => any) | undefined`
- `itemRemoved` — `((args_0: NeuInputTagsRemovedEvent<V>) => any) | undefined`
- `itemReordered` — `((args_0: NeuInputTagsReorderedEvent<V>) => any) | undefined`

## slots

- `item` — `((props: { $implicit: V; value: V; option: T | null; index: number; onRemove: (event: Event, index: number) => void; }) => any) | undefined`
- `removeIcon` — `((props: {}) => any) | undefined`
- `header` — `((props: {}) => any) | undefined`
- `group` — `((props: { $implicit: NeuInputTagsGroup<T>; group: NeuInputTagsGroup<T>; }) => any) | undefined`
- `option` — `(((props: { $implicit: T; option: T; value: V; index: number; }) => any) & ((props: { $implicit: T; option: T; value: V; index: number; }) => any)) | undefined`
- `footer` — `((props: {}) => any) | undefined`
