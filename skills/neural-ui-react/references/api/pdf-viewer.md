# PdfViewer · React 1.0.0

`import { PdfViewer } from "@neural-ui/react/pdf-viewer";`

## PdfViewer · variant 1

- `title` (required) — `string`
- `filename` — `string | undefined`
- `locale` — `"es" | "en" | undefined`
- `onPageChange` — `((page: number) => void) | undefined`
- `onLoadError` — `((error: Error) => void) | undefined`
- `src` (required) — `string`
- `height` — `number | undefined`
- `source` — `undefined`
- `workerSrc` — `undefined`

## PdfViewer · variant 2

- `title` (required) — `string`
- `filename` — `string | undefined`
- `locale` — `"es" | "en" | undefined`
- `onPageChange` — `((page: number) => void) | undefined`
- `onLoadError` — `((error: Error) => void) | undefined`
- `source` (required) — `Blob | Uint8Array<ArrayBufferLike>`
- `workerSrc` (required) — `string`
- `src` — `undefined`
