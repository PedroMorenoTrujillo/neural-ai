# NeuBottomSheet · Vue UI 1.0.0

`import { NeuBottomSheet } from "@neural-ui/vue"`

[Demo EN](https://ui.neuralui.org/vue/v1/en/components/bottom-sheet) · [Demo ES](https://ui.neuralui.org/vue/v1/es/components/bottom-sheet)

## props

- `open` — `boolean | undefined`
- `title` — `string | undefined`
- `ariaLabel` — `string | undefined`
- `closeLabel` — `string | undefined`
- `backdrop` — `boolean | undefined`
- `disableClose` — `boolean | undefined`
- `size` — `NeuBottomSheetSize | undefined`
- `initialFocus` — `string | undefined`

## events

- `closed` — `(() => any) | undefined`
- `closeRequested` — `((args_0: NeuCloseRequest) => any) | undefined`
- `opened` — `(() => any) | undefined`

## slots

- `default` — `((props: {}) => any) | undefined`
