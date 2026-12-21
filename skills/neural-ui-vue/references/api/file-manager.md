# NeuFileManager · Vue UI 1.0.0

`import { NeuFileManager } from "@neural-ui/vue"`

[Demo EN](https://ui.neuralui.org/vue/v1/en/components/file-manager) · [Demo ES](https://ui.neuralui.org/vue/v1/es/components/file-manager)

## props

- `entries` (required) — `readonly NeuFileEntry[]`
- `readonly` — `boolean | undefined`
- `rootLabel` — `string | undefined`
- `folderId` — `string | null | undefined`

## events

- `request` — `((args_0: NeuFileRequest) => any) | undefined`
- `update:folderId` — `((value: string | null) => any) | undefined`

## slots

No named slots in the public declaration.
