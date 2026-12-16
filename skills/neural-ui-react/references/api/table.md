# Table · React 1.0.0

`import { Table } from "@neural-ui/react/table";`

## Table

- `slots` — `{ caption?: ReactNode; summary?: ReactNode; footer?: ReactNode; empty?: ReactNode; error?: ReactNode; loading?: ReactNode; groupHeader?: ((key: string, rows: readonly Row[]) => ReactNode) | undefined; paginator?: (page: number, totalPages: number, go: (page: number) => void) => ReactNode; } | undefined`
- `toolbar` — `ReactNode`
- `searchControl` — `ReactNode`
- `filterBuilder` — `ReactNode`
- `hiddenColumns` — `readonly string[] | undefined`
- `onShowColumn` — `((column: string) => void) | undefined`
- `rowActions` — `{ header: ReactNode; render: (row: Row) => ReactNode; } | undefined`
- `groupBy` — `((row: Row) => string) | undefined`
- `groupFooter` — `((key: string, rows: readonly Row[]) => ReactNode) | undefined`
- `virtualRowHeight` — `number | undefined`
- `secondarySort` — `readonly TableSort[] | undefined`
- `selection` — `TableSelection<Row> | undefined`
- `expansion` — `TableExpansion<Row> | undefined`
- `filter` — `((row: Row) => boolean) | undefined`
- `page` — `number | undefined`
- `defaultPage` — `number | undefined`
- `onPageChange` — `((page: number) => void) | undefined`
- `totalRows` — `number | undefined`
- `rows` (required) — `readonly Row[]`
- `columns` (required) — `readonly TableColumn<Row>[]`
- `getRowId` (required) — `(row: Row) => string | number`
- `caption` (required) — `string`
- `density` — `"compact" | "normal" | "relaxed" | undefined`
- `borders` — `"none" | "rows" | "cells" | undefined`
- `striped` — `boolean | undefined`
- `stickyHeader` — `boolean | undefined`
- `responsive` — `"stacked" | "contained-scroll" | undefined`
- `showCaption` — `boolean | undefined`
- `pageSize` — `number | undefined`
- `paginationPosition` — `"bottom" | "top" | "both" | undefined`
- `renderPageSize` — `(() => ReactNode) | undefined`
- `renderPageJump` — `((page: number, total: number, go: (page: number) => void) => ReactNode) | undefined`
- `announceChanges` — `boolean | undefined`
- `navigation` — `"rows" | "cells" | "native" | undefined`
- `wrapNavigation` — `boolean | undefined`
- `onSortClear` — `(() => void) | undefined`
- `sort` — `TableSort | null | undefined`
- `defaultSort` — `TableSort | null | undefined`
- `onSortChange` — `((sort: TableSort) => void) | undefined`
- `loading` — `boolean | undefined`
- `labels` — `{ hidden?: string; show?: (column: string) => string; details?: string; empty?: string; loading?: string; previous?: string; firstPage?: string; lastPage?: string; page?: string; next?: string; pagination?: string; range?: (start: number, end: number, total: number) => string; } | undefined`
