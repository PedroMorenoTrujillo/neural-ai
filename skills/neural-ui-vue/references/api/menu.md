# NeuMenu · Vue UI 1.0.0

`import { NeuMenu } from "@neural-ui/vue"`

[Demo EN](https://ui.neuralui.org/vue/v1/en/components/menu) · [Demo ES](https://ui.neuralui.org/vue/v1/es/components/menu)

## props

- `items` — `NeuMenuItem[] | undefined`
- `ariaLabel` — `string | undefined`
- `expandedKeys` — `readonly string[] | undefined`

## events

- `expandedKeysChange` — `((args_0: string[]) => any) | undefined`
- `itemClick` — `((args_0: NeuMenuItem) => any) | undefined`

## slots

- `item` — `((scope: { item: NeuMenuItem; $implicit: NeuMenuItem; }) => unknown) | undefined`
