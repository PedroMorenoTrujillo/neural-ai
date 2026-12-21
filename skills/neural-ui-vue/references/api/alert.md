# NeuAlert · Vue UI 1.0.0

`import { NeuAlert } from "@neural-ui/vue"`

[Demo EN](https://ui.neuralui.org/vue/v1/en/components/alert) · [Demo ES](https://ui.neuralui.org/vue/v1/es/components/alert)

## props

- `tone` — `"neutral" | "success" | "info" | "warning" | "danger" | undefined`
- `variant` — `"outline" | "soft" | undefined`
- `title` — `string | undefined`
- `icon` — `string | null | undefined`
- `showIcon` — `boolean | undefined`
- `closable` — `boolean | undefined`
- `closeLabel` — `string | undefined`

## events

- `closed` — `(() => any) | undefined`

## slots

- `default` — `((props: {}) => any) | undefined`
- `actions` — `((props: {}) => any) | undefined`
