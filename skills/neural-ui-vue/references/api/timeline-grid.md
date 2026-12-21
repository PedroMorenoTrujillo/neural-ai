# NeuTimelineGrid · Vue UI 1.0.0

`import { NeuTimelineGrid } from "@neural-ui/vue"`

[Demo EN](https://ui.neuralui.org/vue/v1/en/components/timeline-grid) · [Demo ES](https://ui.neuralui.org/vue/v1/es/components/timeline-grid)

## props

- `columns` — `readonly NeuTimelineGridColumn[] | undefined`
- `rows` — `readonly NeuTimelineGridRow[] | undefined`
- `density` — `"compact" | "normal" | "relaxed" | undefined`
- `stickyLabels` — `boolean | undefined`
- `minColumnWidth` — `string | undefined`
- `selectedItemId` — `string | null | undefined`
- `selectedSlot` — `NeuTimelineGridSlotSelection | null | undefined`

## events

- `itemClick` — `((args_0: NeuTimelineGridItem) => any) | undefined`
- `slotClick` — `((args_0: NeuTimelineGridSlotSelection) => any) | undefined`

## slots

No named slots in the public declaration.
