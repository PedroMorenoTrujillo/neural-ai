# DataImporter · React 1.0.3

`import { DataImporter } from "@neural-ui/react/data-importer";`

## DataImporter · variant 1

- `label` (required) — `string`
- `initialText` — `string | undefined`
- `submit` — `string | undefined`
- `error` — `string | undefined`
- `disabled` — `boolean | undefined`
- `locale` — `"es" | "en" | undefined`
- `editable` — `boolean | undefined`
- `columns` — `undefined`
- `onImport` (required) — `(rows: string[][]) => void`

## DataImporter · variant 2

- `label` (required) — `string`
- `initialText` — `string | undefined`
- `submit` — `string | undefined`
- `error` — `string | undefined`
- `disabled` — `boolean | undefined`
- `locale` — `"es" | "en" | undefined`
- `editable` — `boolean | undefined`
- `columns` (required) — `readonly ImportColumn[]`
- `onImport` (required) — `(rows: Record<string, string>[]) => void`
