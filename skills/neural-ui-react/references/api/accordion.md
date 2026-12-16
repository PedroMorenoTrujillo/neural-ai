# Accordion · React 1.0.0

`import { Accordion } from "@neural-ui/react/accordion";`

## Accordion

- `value` — `readonly string[] | undefined`
- `defaultValue` — `readonly string[] | undefined`
- `onValueChange` — `((value: readonly string[]) => void) | undefined`
- `items` (required) — `readonly { id: string; title: ReactNode; content: ReactNode; disabled?: boolean; }[]`
- `multiple` — `boolean | undefined`
- `bordered` — `boolean | undefined`
