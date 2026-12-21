# NeuDialog · Vue UI 1.0.0

`import { NeuDialog } from "@neural-ui/vue"`

[Demo EN](https://ui.neuralui.org/vue/v1/en/components/dialog) · [Demo ES](https://ui.neuralui.org/vue/v1/es/components/dialog)

## props

- `open` — `boolean | undefined`
- `title` — `string | undefined`
- `size` — `NeuDialogSize | undefined`
- `layout` — `NeuDialogLayout | undefined`
- `disableClose` — `boolean | undefined`
- `responsive` — `boolean | undefined`
- `restoreFocus` — `boolean | undefined`
- `draggable` — `boolean | undefined`
- `resizable` — `boolean | undefined`
- `maximizable` — `boolean | undefined`
- `maximized` — `boolean | undefined`
- `maximizeLabel` — `string | undefined`
- `restoreLabel` — `string | undefined`
- `resizeLabel` — `string | undefined`
- `closeLabel` — `string | undefined`

## events

- `closed` — `(() => any) | undefined`
- `closeRequested` — `((args_0: NeuCloseRequest) => any) | undefined`
- `opened` — `(() => any) | undefined`
- `maximizedChange` — `((args_0: boolean) => any) | undefined`

## slots

- `default` — `((props: {}) => any) | undefined`
- `footer` — `((props: {}) => any) | undefined`
