# NeuMenuButton · Vue UI 1.0.0

`import { NeuMenuButton } from "@neural-ui/vue"`

[Demo EN](https://ui.neuralui.org/vue/v1/en/components/menu-button) · [Demo ES](https://ui.neuralui.org/vue/v1/es/components/menu-button)

## props

- `items` — `NeuMenuItem[] | undefined`
- `label` — `string | undefined`
- `disabled` — `boolean | undefined`

## events

- `itemClick` — `((args_0: NeuMenuItem) => any) | undefined`
- `openChange` — `((args_0: boolean) => any) | undefined`

## slots

- `default` — `((props: {}) => any) | undefined`
- `item` — `((props: { item: NeuMenuItem; $implicit: NeuMenuItem; }) => any) | undefined`
