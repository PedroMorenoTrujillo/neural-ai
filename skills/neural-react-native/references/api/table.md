# @neural-ui/react-native/table

## NeuTable

export declare function NeuTable<Row extends { readonly id: string; }>({ rows, columns, query, selection, defaultSelection, onSelectionChange, sort: controlled, defaultSort, onSortChange, onSelected, emptyLabel, ascendingLabel, descendingLabel, }: NeuTableProps<Row>): import("react").JSX.Element;

import { NeuTable } from "@neural-ui/react-native/table";

| Name | Type | Required | Default expression |
| --- | --- | --- | --- |
| ascendingLabel | string | no | 'Ascending' |
| columns | readonly NeuTableColumn<Row>[] | yes | — |
| defaultSelection | string | no | '' |
| defaultSort | NeuTableSort \| null | no | null |
| descendingLabel | string | no | 'Descending' |
| emptyLabel | string | no | 'No results' |
| onSelected | (row: Row) => void | no | — |
| onSelectionChange | (id: string) => void | no | — |
| onSortChange | (sort: NeuTableSort \| null) => void | no | — |
| query | string | no | '' |
| rows | readonly Row[] | yes | — |
| selection | string | no | — |
| sort | NeuTableSort \| null | no | — |

## NeuTableColumn

export interface NeuTableColumn<Row> { readonly key: string; readonly label: string; readonly value: (row: Row) => string | number; readonly format?: (row: Row) => string; readonly align?: 'start' | 'end'; readonly sortable?: boolean; }

## NeuTableProps

export interface NeuTableProps<Row extends { readonly id: string; }> { rows: readonly Row[]; columns: readonly NeuTableColumn<Row>[]; query?: string; selection?: string; defaultSelection?: string; onSelectionChange?: (id: string) => void; sort?: NeuTableSort | null; defaultSort?: NeuTableSort | null; onSortChange?: (sort: NeuTableSort | null) => void; onSelected?: (row: Row) => void; emptyLabel?: string; ascendingLabel?: string; descendingLabel?: string; }

## NeuTableSort

export interface NeuTableSort { readonly key: string; readonly direction: 'asc' | 'desc'; }
