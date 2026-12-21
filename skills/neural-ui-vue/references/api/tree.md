# NeuTree · Vue UI 1.0.0

`import { NeuTree } from "@neural-ui/vue"`

[Demo EN](https://ui.neuralui.org/vue/v1/en/components/tree) · [Demo ES](https://ui.neuralui.org/vue/v1/es/components/tree)

## props

- `nodes` (required) — `readonly NeuTreeNode<T, K>[]`
- `hierarchy` (required) — `NeuTreeHierarchy<K>`
- `expandedKeys` — `readonly K[] | undefined`
- `selection` — `NeuTreeSelection<K> | undefined`
- `searchable` — `boolean | undefined`
- `virtualization` — `NeuTreeVirtualization | null | undefined`
- `reorderable` — `boolean | undefined`
- `indentSize` — `number | undefined`
- `ariaLabel` — `string | undefined`
- `searchLabel` — `string | undefined`
- `emptyLabel` — `string | undefined`
- `invalidTreeLabel` — `string | undefined`
- `expandLabel` — `string | undefined`
- `collapseLabel` — `string | undefined`
- `retryLabel` — `string | undefined`

## events

- `expandedKeysChange` — `((args_0: NeuTreeExpandedKeysChange<K>) => any) | undefined`
- `selectionChange` — `((args_0: NeuTreeSelectionChange<K>) => any) | undefined`
- `childrenRequest` — `((args_0: NeuTreeChildrenRequest<K>) => any) | undefined`
- `nodeAction` — `((args_0: NeuTreeNodeAction<K>) => any) | undefined`
- `nodeMove` — `((args_0: NeuTreeNodeMove<K>) => any) | undefined`

## slots

- `node` — `((props: { $implicit: T; key: K; level: number; expanded: boolean; selected: boolean; partial: boolean; disabled: boolean; loading: boolean; hasChildren: boolean; }) => any) | undefined`
