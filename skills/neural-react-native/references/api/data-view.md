# @neural-ui/react-native/data-view

## NeuDataView

export declare function NeuDataView({ items, itemTemplate, children, virtualHeight, query, defaultQuery, onQueryChange, descending, defaultDescending, onDescendingChange, loading, error, searchLabel, sortLabel, refreshLabel, emptyLabel, onSelected, onRefresh, }: NeuDataViewProps): import("react").JSX.Element;

import { NeuDataView } from "@neural-ui/react-native/data-view";

| Name | Type | Required | Default expression |
| --- | --- | --- | --- |
| children | (row: NeuDataViewItemContext) => ReactNode | no | — |
| defaultDescending | boolean | no | false |
| defaultQuery | string | no | '' |
| descending | boolean | no | — |
| emptyLabel | string | no | 'No items' |
| error | string | no | '' |
| itemTemplate | (row: NeuDataViewItemContext) => ReactNode | no | — |
| items | readonly NeuOption[] | no | [] |
| loading | boolean | no | false |
| onDescendingChange | (value: boolean) => void | no | — |
| onQueryChange | (query: string) => void | no | — |
| onRefresh | () => void | no | — |
| onSelected | (id: string) => void | no | — |
| query | string | no | — |
| refreshLabel | string | no | 'Refresh' |
| searchLabel | string | no | 'Search items' |
| sortLabel | string | no | 'Reverse order' |
| virtualHeight | number | no | — |

## NeuDataViewItemContext

export interface NeuDataViewItemContext { item: NeuOption; index: number; }

## NeuDataViewProps

export interface NeuDataViewProps { items?: readonly NeuOption[]; itemTemplate?: (row: NeuDataViewItemContext) => ReactNode; children?: (row: NeuDataViewItemContext) => ReactNode; virtualHeight?: number; query?: string; defaultQuery?: string; onQueryChange?: (query: string) => void; descending?: boolean; defaultDescending?: boolean; onDescendingChange?: (value: boolean) => void; loading?: boolean; error?: string; searchLabel?: string; sortLabel?: string; refreshLabel?: string; emptyLabel?: string; onSelected?: (id: string) => void; onRefresh?: () => void; }
