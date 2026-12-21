# NeuTreeTable · Vue UI 1.0.0

`import { NeuTreeTable } from "@neural-ui/vue"`

[Demo EN](https://ui.neuralui.org/vue/v1/en/components/tree-table) · [Demo ES](https://ui.neuralui.org/vue/v1/es/components/tree-table)

## props

- `dataMode` — `NeuTreeTableDataMode | undefined`
- `data` — `readonly T[] | undefined`
- `hierarchy` — `NeuTreeTableHierarchy<K> | undefined`
- `query` — `NeuTreeTableQuery<F> | undefined`
- `columns` — `readonly NeuTreeTableColumn<T, F>[] | undefined`
- `rowKey` (required) — `(value: T) => K`
- `expandedKeys` — `readonly K[] | undefined`
- `selection` — `NeuTreeTableSelection<K> | undefined`
- `layout` — `NeuTreeTableLayoutState | undefined`
- `editState` — `NeuTreeTableEditState<K> | undefined`
- `sortOptions` — `NeuTreeTableSortOptions | undefined`
- `filterOptions` — `NeuTreeTableFilterOptions<T, F> | undefined`
- `paginationOptions` — `NeuTreeTablePaginationOptions | undefined`
- `selectionOptions` — `NeuTreeTableSelectionOptions<T> | undefined`
- `virtualizationOptions` — `NeuTreeTableVirtualizationOptions | undefined`
- `editingOptions` — `NeuTreeTableEditingOptions<T, K, F> | undefined`
- `hierarchyOptions` (required) — `NeuTreeTableHierarchyOptions`
- `rowOptions` — `NeuTreeTableRowOptions<T> | undefined`
- `appearance` — `NeuTreeTableAppearance | undefined`
- `labels` — `NeuTreeTableLabels | undefined`
- `interactionOptions` — `NeuTreeTableInteractionOptions | undefined`
- `exportOptions` — `NeuTreeTableExportOptions | undefined`

## events

- `expandedKeysChange` — `((args_0: NeuTreeTableExpandedKeysChange<K>) => any) | undefined`
- `dataRequest` — `((args_0: NeuTreeTableDataRequest<K, F>) => any) | undefined`
- `editStateChange` — `((args_0: NeuTreeTableEditChange<K>) => any) | undefined`
- `editCommit` — `((args_0: NeuTreeTableEditCommit<T, K, F>) => any) | undefined`
- `editCancel` — `((args_0: NeuTreeTableEditCancel<T, K>) => any) | undefined`
- `rangeChange` — `((args_0: NeuTreeTableRangeChange) => any) | undefined`
- `layoutChange` — `((args_0: NeuTreeTableLayoutChange) => any) | undefined`
- `exportRequest` — `((args_0: NeuTreeTableExportRequest<F>) => any) | undefined`
- `featureError` — `((args_0: NeuTreeTableFeatureError) => any) | undefined`
- `rowAction` — `((args_0: NeuTreeTableRowAction<T, K>) => any) | undefined`
- `selectionChange` — `((args_0: NeuTreeTableSelectionChange<T, K>) => any) | undefined`
- `queryChange` — `((args_0: NeuTreeTableQuery<F>) => any) | undefined`

## slots

- `caption` — `Slot | undefined`
- `toolbar` — `Slot | undefined`
- `summary` — `Slot | undefined`
- `empty` — `Slot | undefined`
- `loading` — `Slot<NeuTreeTableStateContext> | undefined`
- `error` — `Slot<NeuTreeTableStateContext> | undefined`
- `node` — `Slot<NeuTreeTableNodeContext<T, K>> | undefined`
