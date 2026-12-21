# NeuTour · Vue UI 1.0.0

`import { NeuTour } from "@neural-ui/vue"`

[Demo EN](https://ui.neuralui.org/vue/v1/en/components/tour) · [Demo ES](https://ui.neuralui.org/vue/v1/es/components/tour)

## props

- `steps` (required) — `readonly NeuTourStep[]`
- `index` — `number | undefined`
- `open` — `boolean | undefined`

## events

- `dismissed` — `(() => any) | undefined`
- `completed` — `(() => any) | undefined`
- `indexChange` — `((args_0: number) => any) | undefined`
- `targetMissing` — `((args_0: string) => any) | undefined`

## slots

No named slots in the public declaration.
