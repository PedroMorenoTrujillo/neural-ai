# NotificationCenter · React 1.0.3

`import { NotificationCenter } from "@neural-ui/react/notification-center";`

## NotificationCenter

- `items` (required) — `readonly NotificationItem[]`
- `label` (required) — `string`
- `onRead` (required) — `(id: string) => void`
- `onRemove` — `((id: string) => void) | undefined`
- `onReadAll` — `(() => void) | undefined`
- `onClear` — `(() => void) | undefined`
- `emptyLabel` — `string | undefined`
- `readAllLabel` — `string | undefined`
- `removeLabel` — `string | undefined`
- `clearLabel` — `string | undefined`
- `unreadLabel` — `string | undefined`
