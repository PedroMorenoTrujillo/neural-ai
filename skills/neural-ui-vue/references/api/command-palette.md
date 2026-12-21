# NeuCommandPalette · Vue UI 1.0.0

`import { NeuCommandPalette } from "@neural-ui/vue"`

[Demo EN](https://ui.neuralui.org/vue/v1/en/components/command-palette) · [Demo ES](https://ui.neuralui.org/vue/v1/es/components/command-palette)

## props

- `commands` — `readonly NeuCommand[] | undefined`

## events

- `commandAction` — `((args_0: NeuCommandAction) => any) | undefined`

## slots

- `item` — `(((props: { item: NeuCommand; $implicit: NeuCommand; index: number; }) => any) & ((props: { item: NeuCommandAction; $implicit: NeuCommandAction; index: number; }) => any) & ((props: { item: NeuCommandRouterLink; $implicit: NeuCommandRouterLink; index: number; }) => any) & ((props: { item: NeuCommandLink; $implicit: NeuCommandLink; index: number; }) => any)) | undefined`
