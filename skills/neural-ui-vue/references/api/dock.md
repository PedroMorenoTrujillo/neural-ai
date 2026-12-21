# NeuDock · Vue UI 1.0.0

`import { NeuDock } from "@neural-ui/vue"`

[Demo EN](https://ui.neuralui.org/vue/v1/en/components/dock) · [Demo ES](https://ui.neuralui.org/vue/v1/es/components/dock)

## props

- `items` — `NeuDockItem[] | undefined`
- `position` — `NeuDockPosition | undefined`
- `breakpoint` — `string | undefined`
- `ariaLabel` — `string | undefined`
- `ariaLabelledBy` — `string | null | undefined`
- `magnification` — `boolean | undefined`
- `direction` — `NeuTextDirection | undefined`

## events

- `itemClick` — `((args_0: NeuDockItem) => any) | undefined`
- `itemFocus` — `((args_0: FocusEvent) => any) | undefined`
- `itemBlur` — `((args_0: FocusEvent) => any) | undefined`

## slots

- `item` — `((props: { item: NeuDockItem; $implicit: NeuDockItem; index: number; active: boolean; }) => any) | undefined`
