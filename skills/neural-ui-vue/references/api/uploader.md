# NeuUploader · Vue UI 1.0.0

`import { NeuUploader } from "@neural-ui/vue"`

[Demo EN](https://ui.neuralui.org/vue/v1/en/components/uploader) · [Demo ES](https://ui.neuralui.org/vue/v1/es/components/uploader)

## props

- `label` — `string | undefined`
- `hint` — `string | undefined`
- `errorMessage` — `string | undefined`
- `placeholder` — `string | undefined`
- `pickerDescription` — `string | undefined`
- `dropzoneLabel` — `string | undefined`
- `chooseLabel` — `string | undefined`
- `clearLabel` — `string | undefined`
- `progressLabel` — `string | undefined`
- `showPickerText` — `boolean | undefined`
- `showProgress` — `boolean | undefined`
- `listAriaLabel` — `string | undefined`
- `removeAriaLabel` — `string | undefined`
- `acceptedTypesLabel` — `string | undefined`
- `maxFileSizeTextLabel` — `string | undefined`
- `fileCountSingularLabel` — `string | undefined`
- `fileCountPluralLabel` — `string | undefined`
- `emptySelectionMessage` — `string | undefined`
- `invalidTypeMessage` — `string | undefined`
- `maxFileSizeMessage` — `string | undefined`
- `duplicateFileMessage` — `string | undefined`
- `maxFilesMessage` — `string | undefined`
- `accept` — `string | undefined`
- `multiple` — `boolean | undefined`
- `dropzone` — `boolean | undefined`
- `disabled` — `boolean | undefined`
- `readonly` — `boolean | undefined`
- `hidden` — `boolean | undefined`
- `invalid` — `boolean | undefined`
- `pending` — `boolean | undefined`
- `touched` — `boolean | undefined`
- `dirty` — `boolean | undefined`
- `required` — `boolean | undefined`
- `errors` — `readonly unknown[] | undefined`
- `size` — `NeuUploaderSize | undefined`
- `maxFiles` — `number | null | undefined`
- `maxFileSize` — `number | null | undefined`
- `progress` — `number | null | undefined`
- `fileStates` — `Record<string, { status?: NeuUploaderFileStatus; progress?: number | null; error?: string; }> | undefined`
- `retryLabel` — `string | undefined`
- `retryAriaLabel` — `string | undefined`
- `uploadChunk` — `NeuChunkTransport | undefined`
- `chunkSize` — `number | undefined`
- `pauseLabel` — `string | undefined`
- `resumeLabel` — `string | undefined`
- `inputId` — `string | undefined`
- `value` — `readonly File[] | undefined`

## events

- `cleared` — `(() => any) | undefined`
- `touch` — `(() => any) | undefined`
- `update:value` — `((value: readonly File[]) => any) | undefined`
- `filesSelected` — `((args_0: readonly File[]) => any) | undefined`
- `fileRemoved` — `((args_0: File) => any) | undefined`
- `uploaded` — `((args_0: File) => any) | undefined`
- `fileRetry` — `((args_0: NeuUploaderFileItem) => any) | undefined`
- `filesRejected` — `((args_0: NeuUploaderError[]) => any) | undefined`

## slots

- `preview` — `((props: { item: NeuUploaderFileItem; $implicit: NeuUploaderFileItem; }) => any) | undefined`
