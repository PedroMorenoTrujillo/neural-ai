# NeuSplitButton · Vue UI 1.0.0

`import { NeuSplitButton } from "@neural-ui/vue"`

[Demo EN](https://ui.neuralui.org/vue/v1/en/components/split-button) · [Demo ES](https://ui.neuralui.org/vue/v1/es/components/split-button)

## props

- `label` — `string | undefined`
- `tone` — `NeuButtonTone | undefined`
- `variant` — `NeuButtonVariant | undefined`
- `size` — `NeuButtonSize | undefined`
- `disabled` — `boolean | undefined`
- `loading` — `boolean | undefined`
- `actions` — `NeuSplitButtonAction[] | undefined`
- `moreActionsAriaLabel` — `string | undefined`
- `actionsAriaLabel` — `string | undefined`

## events

- `closed` — `(() => any) | undefined`
- `opened` — `(() => any) | undefined`
- `primaryClick` — `((args_0: MouseEvent) => any) | undefined`
- `actionClick` — `((args_0: NeuSplitButtonAction) => any) | undefined`

## slots

- `item` — `((props: { item: NeuSplitButtonAction; $implicit: NeuSplitButtonAction; }) => any) | undefined`
