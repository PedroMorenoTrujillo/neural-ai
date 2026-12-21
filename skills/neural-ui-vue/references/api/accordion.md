# NeuAccordion · Vue UI 1.0.0

`import { NeuAccordion } from "@neural-ui/vue"`

[Demo EN](https://ui.neuralui.org/vue/v1/en/components/accordion) · [Demo ES](https://ui.neuralui.org/vue/v1/es/components/accordion)

## props

- `items` — `readonly T[] | undefined`
- `multiple` — `boolean | undefined`
- `bordered` — `boolean | undefined`
- `expandedKeys` — `readonly K[] | undefined`
- `initialExpandedKeys` — `readonly K[] | undefined`

## events

- `expandedKeysChange` — `((args_0: readonly K[]) => any) | undefined`
- `panelToggle` — `((args_0: NeuAccordionPanelToggle<K>) => any) | undefined`

## slots

- `header` — `((props: { item: T; $implicit: T; expanded: boolean; }) => any) | undefined`
- `body` — `((props: { item: T; $implicit: T; expanded: boolean; }) => any) | undefined`
