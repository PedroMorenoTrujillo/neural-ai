# NeuTieredMenu · Vue UI 1.0.0

`import { NeuTieredMenu } from "@neural-ui/vue"`

[Demo EN](https://ui.neuralui.org/vue/v1/en/components/tiered-menu) · [Demo ES](https://ui.neuralui.org/vue/v1/es/components/tiered-menu)

## props

- `items` — `NeuMenuItem[] | undefined`
- `ariaLabel` — `string | undefined`
- `expandedKeys` — `readonly string[] | undefined`

## events

- `expandedKeysChange` — `((args_0: string[]) => any) | undefined`
- `itemClick` — `((args_0: NeuMenuItem) => any) | undefined`

## slots

- `item` — `((context: { item: NeuMenuItem; $implicit: NeuMenuItem; }) => unknown) | undefined`
