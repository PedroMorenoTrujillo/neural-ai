# @neural-ui/react-native/virtual-list

## NeuVirtualList

export declare function NeuVirtualList({ ref, items, disabled, estimatedItemHeight, height, emptyLabel, onSelected, onEndReached, listHeader, listFooter, children, itemTemplate, }: NeuVirtualListProps): import("react").JSX.Element;

import { NeuVirtualList } from "@neural-ui/react-native/virtual-list";

| Name | Type | Required | Default expression |
| --- | --- | --- | --- |
| children | (row: NeuVirtualListItemContext) => ReactNode | no | — |
| disabled | boolean | no | false |
| emptyLabel | string | no | 'No items' |
| estimatedItemHeight | number | no | 84 |
| height | number | no | 400 |
| itemTemplate | (row: NeuVirtualListItemContext) => ReactNode | no | — |
| items | readonly NeuOption[] | no | [] |
| listFooter | ReactNode | no | — |
| listHeader | ReactNode | no | — |
| onEndReached | () => void | no | — |
| onSelected | (id: string) => void | no | — |
| ref | Ref<NeuVirtualListHandle> | no | — |

## NeuVirtualListHandle

export interface NeuVirtualListHandle { scrollToIndex: (index: number) => void; scrollToTop: () => void; }

## NeuVirtualListItemContext

export interface NeuVirtualListItemContext { item: NeuOption; index: number; disabled: boolean; }

## NeuVirtualListProps

export interface NeuVirtualListProps { ref?: Ref<NeuVirtualListHandle>; items?: readonly NeuOption[]; disabled?: boolean; estimatedItemHeight?: number; height?: number; emptyLabel?: string; onSelected?: (id: string) => void; onEndReached?: () => void; listHeader?: ReactNode; listFooter?: ReactNode; children?: (row: NeuVirtualListItemContext) => ReactNode; itemTemplate?: (row: NeuVirtualListItemContext) => ReactNode; }
