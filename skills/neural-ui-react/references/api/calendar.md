# Calendar · React 1.0.0

`import { Calendar } from "@neural-ui/react/calendar";`

## Calendar

- `value` — `string | undefined`
- `defaultValue` — `string | undefined`
- `onValueChange` — `((value: string) => void) | undefined`
- `renderEvent` — `((event: CalendarEvent) => React.ReactNode) | undefined`
- `month` (required) — `string`
- `locale` — `string | undefined`
- `previous` — `string | undefined`
- `next` — `string | undefined`
- `todayLabel` — `string | undefined`
- `today` — `string | undefined`
- `firstDayOfWeek` — `number | undefined`
- `showHeader` — `boolean | undefined`
- `events` — `readonly CalendarEvent[] | undefined`
- `maxVisibleEvents` — `number | undefined`
- `onEventClick` — `((event: CalendarEvent) => void) | undefined`
- `view` — `"month" | "week" | "day" | undefined`
- `onMonthChange` — `((month: string) => void) | undefined`
