# NeuTimeline · Vue UI 1.0.0

`import { NeuTimeline } from "@neural-ui/vue"`

[Demo EN](https://ui.neuralui.org/vue/v1/en/components/timeline) · [Demo ES](https://ui.neuralui.org/vue/v1/es/components/timeline)

## props

- `items` — `readonly NeuTimelineItem[] | undefined`
- `align` — `"left" | "right" | "alternate" | undefined`
- `density` — `"compact" | "normal" | "relaxed" | undefined`
- `reverse` — `boolean | undefined`
- `ariaLabel` — `string | undefined`

## events

No named events in the public declaration.

## slots

- `marker` — `((props: { item: NeuTimelineItem; }) => any) | undefined`
- `item` — `((props: { item: NeuTimelineItem; index: number; }) => any) | undefined`
