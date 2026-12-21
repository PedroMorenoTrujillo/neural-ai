# NeuSavedViews · Vue UI 1.0.0

`import { NeuSavedViews } from "@neural-ui/vue"`

[Demo EN](https://ui.neuralui.org/vue/v1/en/components/saved-views) · [Demo ES](https://ui.neuralui.org/vue/v1/es/components/saved-views)

## props

- `value` (required) — `T`
- `label` — `string | undefined`
- `disabled` — `boolean | undefined`
- `shareable` — `boolean | undefined`
- `views` — `readonly NeuSavedView<T>[] | undefined`

## events

- `applied` — `((args_0: NeuSavedView<T>) => any) | undefined`
- `shared` — `((args_0: NeuSavedView<T>) => any) | undefined`
- `update:views` — `((value: readonly NeuSavedView<T>[]) => any) | undefined`

## slots

No named slots in the public declaration.
