# Kanban · React 1.0.3

`import { Kanban } from "@neural-ui/react/kanban";`

## Kanban

- `value` — `readonly TaskCard[] | undefined`
- `defaultValue` — `readonly TaskCard[] | undefined`
- `onValueChange` — `((value: readonly TaskCard[]) => void) | undefined`
- `columns` (required) — `readonly string[]`
- `moveLabel` — `string | undefined`
- `up` — `string | undefined`
- `down` — `string | undefined`
- `instructions` — `string | undefined`
- `moveAnnouncement` — `((move: KanbanMove) => string) | undefined`
- `invalidLabel` — `string | undefined`
- `emptyLabel` — `string | undefined`
- `columnWidth` — `number | undefined`
- `showCounts` — `boolean | undefined`
- `showWipLimit` — `boolean | undefined`
- `showSelect` — `boolean | undefined`
- `limits` — `Readonly<Record<string, number>> | undefined`
- `colors` — `Readonly<Record<string, string>> | undefined`
