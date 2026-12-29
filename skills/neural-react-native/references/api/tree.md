# @neural-ui/react-native/tree

## NeuTree

export declare function NeuTree({ label, nodes, expanded, defaultExpanded, onExpandedChange, value, defaultValue, onValueChange, disabled, readonly, leafOnly, expandLabel, emptyLabel, onSelected, onTouch, }: NeuTreeProps): import("react").JSX.Element;

import { NeuTree } from "@neural-ui/react-native/tree";

| Name | Type | Required | Default expression |
| --- | --- | --- | --- |
| defaultExpanded | readonly string[] | no | [] |
| defaultValue | string | no | '' |
| disabled | boolean | no | false |
| emptyLabel | string | no | 'No items' |
| expandLabel | string | no | 'Expand' |
| expanded | readonly string[] | no | — |
| label | string | no | 'Tree' |
| leafOnly | boolean | no | false |
| nodes | readonly NeuTreeNode[] | no | [] |
| onExpandedChange | (ids: readonly string[]) => void | no | — |
| onSelected | (id: string) => void | no | — |
| onTouch | () => void | no | — |
| onValueChange | (id: string) => void | no | — |
| readonly | boolean | no | false |
| value | string | no | — |

## NeuTreeNode

export interface NeuTreeNode extends NeuOption { readonly children?: readonly NeuTreeNode[]; }

## NeuTreeProps

export interface NeuTreeProps { label?: string; nodes?: readonly NeuTreeNode[]; expanded?: readonly string[]; defaultExpanded?: readonly string[]; onExpandedChange?: (ids: readonly string[]) => void; value?: string; defaultValue?: string; onValueChange?: (id: string) => void; disabled?: boolean; readonly?: boolean; leafOnly?: boolean; expandLabel?: string; emptyLabel?: string; onSelected?: (id: string) => void; onTouch?: () => void; }

## NeuTreeRow

export interface NeuTreeRow { readonly node: NeuTreeNode; readonly depth: number; readonly disabled: boolean; readonly branch: boolean; }

## findTreeNode

export declare function findTreeNode(nodes: readonly NeuTreeNode[], id: string): { node: NeuTreeNode; disabled: boolean; } | null;

## visibleTree

export declare function visibleTree(nodes: readonly NeuTreeNode[], expanded: readonly string[]): readonly NeuTreeRow[];
