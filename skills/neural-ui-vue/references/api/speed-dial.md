# NeuSpeedDial · Vue UI 1.0.0

`import { NeuSpeedDial } from "@neural-ui/vue"`

[Demo EN](https://ui.neuralui.org/vue/v1/en/components/speed-dial) · [Demo ES](https://ui.neuralui.org/vue/v1/es/components/speed-dial)

## props

- `id` — `string | undefined`
- `items` — `readonly NeuSpeedDialItem[] | undefined`
- `open` — `boolean | null | undefined`
- `direction` — `NeuSpeedDialDirection | undefined`
- `type` — `NeuSpeedDialType | undefined`
- `radius` — `number | undefined`
- `mask` — `boolean | undefined`
- `disabled` — `boolean | undefined`
- `hideOnClickOutside` — `boolean | undefined`
- `animation` — `Readonly<NeuSpeedDialAnimationConfig> | undefined`
- `tooltip` — `Readonly<NeuSpeedDialTooltipConfig> | null | undefined`
- `ariaLabel` — `string | null | undefined`
- `ariaLabelledBy` — `string | null | undefined`
- `ariaDescribedBy` — `string | null | undefined`
- `tabindex` — `number | undefined`

## events

- `closed` — `((args_0: NeuSpeedDialVisibilityEvent) => any) | undefined`
- `opened` — `((args_0: NeuSpeedDialVisibilityEvent) => any) | undefined`
- `openChange` — `((args_0: boolean) => any) | undefined`
- `triggerClick` — `((args_0: MouseEvent) => any) | undefined`
- `itemActivate` — `((args_0: NeuSpeedDialItemEvent) => any) | undefined`

## slots

- `item` — `((props: { item: NeuSpeedDialItem; $implicit: NeuSpeedDialItem; index: number; active: boolean; disabled: boolean; open: boolean; }) => any) | undefined`
- `trigger` — `((props: { $implicit: boolean; open: boolean; }) => any) | undefined`
