# NeuToolbar · Vue UI 1.0.0

`import { NeuToolbar } from "@neural-ui/vue"`

[Demo EN](https://ui.neuralui.org/vue/v1/en/components/toolbar) · [Demo ES](https://ui.neuralui.org/vue/v1/es/components/toolbar)

## props

- `size` — `NeuToolbarSize | undefined`
- `shadow` — `boolean | undefined`
- `bordered` — `boolean | undefined`
- `density` — `NeuDensity | undefined`
- `wrap` — `NeuToolbarWrap | undefined`
- `tone` — `NeuToolbarTone | undefined`
- `variant` — `NeuToolbarVariant | undefined`
- `actions` — `readonly NeuToolbarAction[] | undefined`
- `moreActionsLabel` — `string | undefined`

## events

- `actionSelected` — `((args_0: NeuToolbarAction) => any) | undefined`

## slots

- `start` — `((props: {}) => any) | undefined`
- `center` — `((props: {}) => any) | undefined`
- `end` — `((props: {}) => any) | undefined`
- `secondary` — `((props: {}) => any) | undefined`
- `default` — `((props: {}) => any) | undefined`
