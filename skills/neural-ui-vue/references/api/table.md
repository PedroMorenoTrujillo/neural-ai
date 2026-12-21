# NeuTable · Vue UI 1.0.0

`import { NeuTable } from "@neural-ui/vue"`

[Demo EN](https://ui.neuralui.org/vue/v1/en/components/table) · [Demo ES](https://ui.neuralui.org/vue/v1/es/components/table)

## props

- `virtualizationOptions` — `NeuTableVirtualizationOptions | undefined`
- `grouping` — `NeuTableGroupingState<F> | null | undefined`
- `groupingOptions` — `NeuTableGroupingOptions<T, F> | undefined`
- `interactionOptions` — `NeuTableInteractionOptions | undefined`
- `columnOptions` — `NeuTableColumnOptions | undefined`
- `layout` — `NeuTableLayoutState | undefined`
- `paginationOptions` — `NeuTablePaginationOptions | undefined`
- `appearance` — `NeuTableAppearance | undefined`
- `rowTrackBy` — `NeuRowTrackBy<T> | undefined`
- `expansionOptions` — `NeuTableExpansionOptions<T> | undefined`
- `expandedKeys` — `readonly K[] | undefined`
- `editState` — `NeuTableEditState<K> | undefined`
- `editingOptions` — `NeuTableEditingOptions<T, K, F> | undefined`
- `dataMode` — `NeuTableDataMode | undefined`
- `metadata` — `NeuTableMetadata | undefined`
- `data` — `readonly T[] | undefined`
- `columns` — `readonly NeuTableColumn<T, F>[] | undefined`
- `rowKey` (required) — `(row: T) => K`
- `query` — `NeuTableQuery<F> | undefined`
- `sortOptions` — `NeuTableSortOptions | undefined`
- `filterOptions` — `NeuTableFilterOptions<T, F> | undefined`
- `rowOptions` — `NeuTableRowOptions<T, K> | undefined`
- `selection` — `NeuTableSelection<K, F> | undefined`
- `selectionOptions` — `NeuTableSelectionOptions<T> | undefined`
- `labels` — `NeuTableLabels | undefined`

## events

- `expandedKeysChange` — `((args_0: NeuTableExpandedKeysChange<K>) => any) | undefined`
- `dataRequest` — `((args_0: NeuTableDataRequest<F>) => any) | undefined`
- `editStateChange` — `((args_0: NeuTableEditChange<K>) => any) | undefined`
- `editCommit` — `((args_0: NeuTableEditCommit<T, K, F>) => any) | undefined`
- `editCancel` — `((args_0: NeuTableEditCancel<T, K>) => any) | undefined`
- `rangeChange` — `((args_0: NeuTableRangeChange) => any) | undefined`
- `layoutChange` — `((args_0: NeuTableLayoutChange) => any) | undefined`
- `groupingChange` — `((args_0: NeuTableGroupingChange<F>) => any) | undefined`
- `exportRequest` — `((args_0: NeuTableExportRequest<F>) => any) | undefined`
- `pasteResult` — `((args_0: NeuTablePasteResult<T, K, F>) => any) | undefined`
- `featureError` — `((args_0: NeuTableFeatureError) => any) | undefined`
- `rowAction` — `((args_0: NeuTableRowAction<T, K>) => any) | undefined`
- `rowReorder` — `((args_0: NeuTableRowMove<K>) => any) | undefined`
- `selectionChange` — `((args_0: NeuTableSelectionChange<T, K, F>) => any) | undefined`
- `queryChange` — `((args_0: NeuTableQuery<F>) => any) | undefined`

## slots

- `loading` — `((props: { loading?: boolean | undefined; error?: unknown; retry?: (() => void) | undefined; }) => any) | undefined`
- `error` — `((props: { loading?: boolean | undefined; error?: unknown; retry?: (() => void) | undefined; }) => any) | undefined`
- `empty` — `((props: { loading?: boolean | undefined; error?: unknown; retry?: (() => void) | undefined; }) => any) | undefined`
- `toolbar` — `((props: {}) => any) | undefined`
- `paginator` — `(((props: { page: number; pageSize: number; humanPage: number; pageCount: number | null; total: number | null; rangeStart: number; rangeEnd: number; canFirst: boolean; canPrevious: boolean; canNext: boolean; canLast: boolean; pageSizeOptions: readonly number[]; changePage: (page: number) => void; changePageSize: (pageSize: number) => void; }) => any) & ((props: { page: number; pageSize: number; humanPage: number; pageCount: number | null; total: number | null; rangeStart: number; rangeEnd: number; canFirst: boolean; canPrevious: boolean; canNext: boolean; canLast: boolean; pageSizeOptions: readonly number[]; changePage: (page: number) => void; changePageSize: (pageSize: number) => void; }) => any)) | undefined`
- `caption` — `((props: {}) => any) | undefined`
- `groupHeader` — `((props: { id: string; level: number; value: unknown; rows: readonly T[]; expanded: boolean; }) => any) | undefined`
- `groupFooter` — `((props: { id: string; level: number; value: unknown; rows: readonly T[]; expanded: boolean; }) => any) | undefined`
- `rowDetail` — `((props: { row: T; $implicit: T; key: K; index: number; selected: boolean; expanded: boolean; disabled: boolean; }) => any) | undefined`
- `summary` — `((props: {}) => any) | undefined`
