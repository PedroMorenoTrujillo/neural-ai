# FileManager · React 1.0.0

`import { FileManager } from "@neural-ui/react/file-manager";`

## FileManager

- `files` (required) — `readonly FileEntry[]`
- `back` — `string | undefined`
- `onOpen` (required) — `(file: FileEntry) => void`
- `readOnly` — `boolean | undefined`
- `rootLabel` — `string | undefined`
- `folderId` — `string | null | undefined`
- `onFolderChange` — `((id: string | null) => void) | undefined`
- `onRequest` — `((request: FileRequest) => void) | undefined`
- `locale` — `"es" | "en" | undefined`
