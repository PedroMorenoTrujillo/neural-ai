# Scheduler · React 1.0.0

`import { Scheduler } from "@neural-ui/react/scheduler";`

## Scheduler

- `date` (required) — `string`
- `timeZone` — `string | undefined`
- `locale` — `"es" | "en" | undefined`
- `label` (required) — `string`
- `renderEvent` — `((event: TimedAppointment) => React.ReactNode) | undefined`
- `events` (required) — `readonly (TimedAppointment | Appointment)[]`
- `series` — `readonly WeeklySeries[] | undefined`
- `view` — `"week" | "day" | undefined`
- `readOnly` — `boolean | undefined`
- `onSelect` — `((event: Appointment) => void) | undefined`
- `onDateChange` — `((date: string) => void) | undefined`
- `onViewChange` — `((view: "day" | "week") => void) | undefined`
- `onEventChange` — `((proposal: SchedulerChange) => void) | undefined`
- `onSeriesChange` — `((series: WeeklySeries) => void) | undefined`
