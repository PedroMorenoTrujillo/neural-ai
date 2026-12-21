# NeuCompare · Vue UI 1.0.0

`import { NeuCompare } from "@neural-ui/vue"`

[Demo EN](https://ui.neuralui.org/vue/v1/en/components/compare) · [Demo ES](https://ui.neuralui.org/vue/v1/es/components/compare)

## props

- `value` — `number | undefined`
- `defaultValue` — `number | undefined`
- `orientation` — `"horizontal" | "vertical" | undefined`
- `min` — `number | undefined`
- `max` — `number | undefined`
- `step` — `number | undefined`
- `slideOnHover` — `boolean | undefined`
- `disabled` — `boolean | undefined`

## events

- `valueChange` — `((args_0: NeuCompareValueChangeEvent) => any) | undefined`
- `valueChangeEnd` — `((args_0: NeuCompareValueChangeEvent) => any) | undefined`

## slots

- `default` — `((props: {}) => any) | undefined`
