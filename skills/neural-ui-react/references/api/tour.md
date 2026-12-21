# Tour · React 1.0.3

`import { Tour } from "@neural-ui/react/tour";`

## Tour

- `label` (required) — `string`
- `steps` (required) — `readonly TourStep[]`
- `next` — `string | undefined`
- `previous` — `string | undefined`
- `done` — `string | undefined`
- `closeLabel` — `string | undefined`
- `step` — `number | undefined`
- `defaultStep` — `number | undefined`
- `startStep` — `number | undefined`
- `onStepChange` — `((step: number) => void) | undefined`
- `onComplete` — `(() => void) | undefined`
- `onDismiss` — `(() => void) | undefined`
- `disabled` — `boolean | undefined`
