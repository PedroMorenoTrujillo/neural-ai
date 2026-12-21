# NeuButton · Vue UI 1.0.0

`import { NeuButton } from "@neural-ui/vue"`

[Demo EN](https://ui.neuralui.org/vue/v1/en/components/button) · [Demo ES](https://ui.neuralui.org/vue/v1/es/components/button)

## props

- `type` — `"reset" | "button" | "submit" | undefined`
- `tone` — `NeuButtonTone | undefined`
- `variant` — `NeuButtonVariant | undefined`
- `size` — `NeuButtonSize | undefined`
- `disabled` — `boolean | undefined`
- `loading` — `boolean | undefined`
- `fullWidth` — `boolean | undefined`
- `icon` — `string | null | undefined`
- `iconPosition` — `NeuButtonIconPosition | undefined`
- `iconOnly` — `boolean | undefined`
- `ariaLabel` — `string | undefined`

## events

- `neuClick` — `((event: MouseEvent) => any) | undefined`

## slots

- `default` — `((props: {}) => any) | undefined`
