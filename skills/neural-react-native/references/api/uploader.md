# @neural-ui/react-native/uploader

## NeuFile

export interface NeuFile { readonly uri: string; readonly name: string; readonly size?: number; readonly mimeType?: string; }

## NeuFilePicker

export interface NeuFilePicker { pick(options: { type: readonly string[]; multiple: boolean; }): Promise<readonly NeuFile[] | null>; }

## NeuUpload

export type NeuUpload = (file: NeuFile, progress: (percent: number) => void, signal: AbortSignal) => Promise<void>;

## NeuUploadItem

export interface NeuUploadItem { readonly id: string; readonly file: NeuFile; readonly state: 'selected' | 'uploading' | 'complete' | 'error'; readonly progress: number; readonly error?: string; }

## NeuUploader

export declare function NeuUploader(props: NeuUploaderProps): import("react").JSX.Element;

import { NeuUploader } from "@neural-ui/react-native/uploader";

| Name | Type | Required | Default expression |
| --- | --- | --- | --- |
| chooseLabel | string | no | 'Choose files' |
| defaultFiles | readonly NeuUploadItem[] | no | [] |
| disabled | boolean | no | false |
| files | readonly NeuUploadItem[] | no | — |
| label | string | no | 'Files' |
| maxBytes | number | no | 10 * 1024 * 1024 |
| maxFiles | number | no | 10 |
| multiple | boolean | no | true |
| onCompleted | (file: NeuFile) => void | no | — |
| onFilesChange | (items: readonly NeuUploadItem[]) => void | no | — |
| onRejected | (message: string) => void | no | — |
| onSelected | (files: readonly NeuFile[]) => void | no | — |
| picker | NeuFilePicker | no | file_picker_1.expoPicker |
| removeLabel | string | no | 'Remove' |
| stateLabels | Readonly<Record<NeuUploadItem['state'], string>> | no | { selected: 'File selected', uploading: 'Uploading', complete: 'Upload complete', error: 'Upload failed', } |
| types | readonly string[] | no | ['*/*'] |
| upload | NeuUpload | no | — |
| uploadLabel | string | no | 'Upload' |

## NeuUploaderProps

export interface NeuUploaderProps { label?: string; files?: readonly NeuUploadItem[]; defaultFiles?: readonly NeuUploadItem[]; onFilesChange?: (items: readonly NeuUploadItem[]) => void; disabled?: boolean; types?: readonly string[]; multiple?: boolean; maxFiles?: number; maxBytes?: number; chooseLabel?: string; uploadLabel?: string; removeLabel?: string; stateLabels?: Readonly<Record<NeuUploadItem['state'], string>>; upload?: NeuUpload; picker?: NeuFilePicker; onSelected?: (files: readonly NeuFile[]) => void; onCompleted?: (file: NeuFile) => void; onRejected?: (message: string) => void; }
