# NeuCalendar · Vue UI 1.0.0

`import { NeuCalendar } from "@neural-ui/vue"`

[Demo EN](https://ui.neuralui.org/vue/v1/en/components/calendar) · [Demo ES](https://ui.neuralui.org/vue/v1/es/components/calendar)

## props

- `events` — `NeuCalendarEvent[] | undefined`
- `view` — `NeuCalendarView | undefined`
- `selectedDate` — `string | Date | undefined`
- `locale` — `string | undefined`
- `maxVisibleEvents` — `number | undefined`
- `showHeader` — `boolean | undefined`
- `labels` — `Partial<NeuCalendarLabels> | undefined`
- `firstDayOfWeek` — `number | undefined`

## events

- `selectedDateChange` — `((args_0: Date) => any) | undefined`
- `eventClick` — `((args_0: NeuCalendarEvent) => any) | undefined`

## slots

- `event` — `(((props: { $implicit: NormalizedCalendarEvent; view: string; }) => any) & ((props: { $implicit: NormalizedCalendarEvent; view: string; }) => any) & ((props: { $implicit: NormalizedCalendarEvent; view: string; }) => any)) | undefined`
