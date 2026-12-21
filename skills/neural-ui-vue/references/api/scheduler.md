# NeuScheduler · Vue UI 1.0.0

`import { NeuScheduler } from "@neural-ui/vue"`

[Demo EN](https://ui.neuralui.org/vue/v1/en/components/scheduler) · [Demo ES](https://ui.neuralui.org/vue/v1/es/components/scheduler)

## props

- `date` (required) — `string`
- `timeZone` — `string | undefined`
- `view` — `NeuSchedulerView | undefined`
- `events` — `readonly NeuSchedulerEvent[] | undefined`
- `series` — `readonly NeuSchedulerSeries[] | undefined`
- `readonly` — `boolean | undefined`

## events

- `viewChange` — `((args_0: NeuSchedulerView) => any) | undefined`
- `dateChange` — `((args_0: string) => any) | undefined`
- `eventChange` — `((args_0: NeuSchedulerEventProposal) => any) | undefined`
- `seriesChange` — `((args_0: NeuSchedulerSeriesProposal) => any) | undefined`

## slots

- `item` — `((props: { $implicit: { event: NeuSchedulerEvent; date: string; timeLabel: string; seriesId: string | null; occurrenceDate: string | null; edit: ((event: Event) => void) | null; }; }) => any) | undefined`
