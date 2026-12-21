# Stepper · React 1.0.3

`import { Stepper } from "@neural-ui/react/stepper";`

## Stepper

- `value` — `number | undefined`
- `defaultValue` — `number | undefined`
- `onValueChange` — `((value: number) => void) | undefined`
- `steps` (required) — `readonly string[]`
- `completed` — `readonly number[] | undefined`
- `disabledSteps` — `readonly number[] | undefined`
- `renderStep` — `((index: number) => import("react").ReactNode) | undefined`
- `descriptions` — `readonly string[] | undefined`
- `disabled` — `boolean | undefined`
- `linear` — `boolean | undefined`
- `label` (required) — `string`
