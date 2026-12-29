# @neural-ui/react-native/detail-list

## NeuDetailItem

export interface NeuDetailItem { readonly id: string; readonly label: string; readonly value: string; readonly action?: string; }

## NeuDetailList

export declare function NeuDetailList({ items, columns, emptyValue, onAction, }: NeuDetailListProps): import("react").JSX.Element;

import { NeuDetailList } from "@neural-ui/react-native/detail-list";

| Name | Type | Required | Default expression |
| --- | --- | --- | --- |
| columns | number | no | 3 |
| emptyValue | string | no | '—' |
| items | readonly NeuDetailItem[] | yes | — |
| onAction | (item: NeuDetailItem) => void | no | — |

## NeuDetailListProps

export interface NeuDetailListProps { items: readonly NeuDetailItem[]; columns?: number; emptyValue?: string; onAction?: (item: NeuDetailItem) => void; }
