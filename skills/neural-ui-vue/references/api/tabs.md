# NeuTabs · Vue UI 1.0.0

`import { NeuTabs } from "@neural-ui/vue"`

[Demo EN](https://ui.neuralui.org/vue/v1/en/components/tabs) · [Demo ES](https://ui.neuralui.org/vue/v1/es/components/tabs)

## props

- `tabs` — `readonly NeuTab<NeuTabKey>[] | undefined`
- `activeId` — `NeuTabKey | null | undefined`
- `initialActiveId` — `NeuTabKey | null | undefined`
- `flush` — `boolean | undefined`
- `ariaLabel` — `string | undefined`

## events

- `activeIdChange` — `((args_0: NeuTabKey | null) => any) | undefined`

## slots

- `label` — `((props: { tab: NeuTab<NeuTabKey>; active: boolean; }) => any) | undefined`
- `default` — `((props: {}) => any) | undefined`
