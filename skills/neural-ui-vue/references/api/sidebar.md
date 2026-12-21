# NeuSidebar · Vue UI 1.0.0

`import { NeuSidebar } from "@neural-ui/vue"`

[Demo EN](https://ui.neuralui.org/vue/v1/en/components/sidebar) · [Demo ES](https://ui.neuralui.org/vue/v1/es/components/sidebar)

## props

- `side` — `"left" | "right" | undefined`
- `open` — `boolean | undefined`
- `persistent` — `boolean | undefined`
- `hideHeader` — `boolean | undefined`
- `ariaLabel` — `string | undefined`
- `closeLabel` — `string | undefined`
- `closeOnEscape` — `boolean | undefined`
- `restoreFocus` — `boolean | undefined`
- `collapsed` — `boolean | undefined`
- `initialCollapsed` — `boolean | undefined`

## events

- `closed` — `(() => any) | undefined`
- `closeRequested` — `((args_0: NeuCloseRequest) => any) | undefined`
- `opened` — `(() => any) | undefined`
- `collapsedChange` — `((args_0: boolean) => any) | undefined`

## slots

- `header` — `((props: {}) => any) | undefined`
- `default` — `((props: {}) => any) | undefined`
- `footer` — `((props: {}) => any) | undefined`
