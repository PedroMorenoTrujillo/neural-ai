# Timeline · React 1.0.0

`import { Timeline } from "@neural-ui/react/timeline";`

## Timeline

- `align` — `"left" | "right" | "alternate" | undefined`
- `density` — `"compact" | "normal" | "relaxed" | undefined`
- `label` — `string | undefined`
- `reverse` — `boolean | undefined`
- `items` (required) — `readonly { id: string; title: string; time: string; tone?: "neutral" | "info" | "success" | "warning" | "danger"; icon?: import("react").ReactNode; description?: import("react").ReactNode; }[]`
