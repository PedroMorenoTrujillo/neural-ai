# DateInput · React 1.0.3

`import { DateInput } from "@neural-ui/react/date-input";`

## DateInput

- `value` — `string | undefined`
- `defaultValue` — `string | undefined`
- `onValueChange` — `((value: string) => void) | undefined`
- `label` (required) — `string`
- `id` — `string | undefined`
- `name` — `string | undefined`
- `locale` — `"es" | "en" | "es-ES" | "en-US" | "fr" | "de" | undefined`
- `controlSize` — `"sm" | "md" | "lg" | undefined`
- `presentation` — `"inline" | "overlay" | undefined`
- `firstDayOfWeek` — `number | undefined`
- `invalid` — `boolean | undefined`
- `ariaLabel` — `string | undefined`
- `describedBy` — `string | undefined`
- `placeholder` — `string | undefined`
- `step` — `number | undefined`
- `yearRange` — `number | undefined`
- `dateFormat` — `"full" | "short" | "medium" | "long" | "numeric" | undefined`
- `labels` — `Partial<DateLabels> | undefined`
- `includeTime` — `boolean | undefined`
- `mode` — `"time" | "multiple" | "month" | "date" | "year" | "range" | "datetime" | undefined`
- `showWeekNumbers` — `boolean | undefined`
- `showMonthYearPicker` — `boolean | undefined`
- `showFooter` — `boolean | undefined`
- `endValue` — `string | undefined`
- `defaultEndValue` — `string | undefined`
- `onEndValueChange` — `((value: string) => void) | undefined`
- `presets` — `readonly { label: string; start: string; end: string; }[] | undefined`
- `staticLabel` — `boolean | undefined`
- `hint` — `string | undefined`
- `error` — `string | undefined`
- `disabledDates` — `readonly string[] | undefined`
- `min` — `string | undefined`
- `max` — `string | undefined`
- `required` — `boolean | undefined`
- `disabled` — `boolean | undefined`
- `readOnly` — `boolean | undefined`
