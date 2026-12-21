# NeuFilterBuilder · Vue UI 1.0.0

`import { NeuFilterBuilder } from "@neural-ui/vue"`

[Demo EN](https://ui.neuralui.org/vue/v1/en/components/filter-builder) · [Demo ES](https://ui.neuralui.org/vue/v1/es/components/filter-builder)

## props

- `fields` (required) — `readonly NeuFilterBuilderField<F>[]`
- `value` — `NeuFilterExpression<F> | null | undefined`
- `readonly` — `boolean | undefined`
- `commit` — `"immediate" | "explicit" | undefined`
- `labels` — `Partial<NeuFilterBuilderLabels> | undefined`

## events

- `update:value` — `((args_0: NeuFilterExpression<F> | null) => any) | undefined`

## slots

- `editor` — `((props: NeuFilterBuilderEditorContext<F>) => VNode[]) | undefined`
