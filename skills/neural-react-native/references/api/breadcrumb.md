# @neural-ui/react-native/breadcrumb

## NeuBreadcrumb

export declare function NeuBreadcrumb({ items, separator, expandLabel, collapseLabel, onSelected, }: NeuBreadcrumbProps): import("react").JSX.Element;

import { NeuBreadcrumb } from "@neural-ui/react-native/breadcrumb";

| Name | Type | Required | Default expression |
| --- | --- | --- | --- |
| collapseLabel | string | no | 'Collapse path' |
| expandLabel | string | no | 'Show full path' |
| items | readonly NeuBreadcrumbItem[] | yes | — |
| onSelected | (item: NeuBreadcrumbItem) => void | no | — |
| separator | string | no | '›' |

## NeuBreadcrumbItem

export interface NeuBreadcrumbItem { readonly id: string; readonly label: string; readonly disabled?: boolean; }

## NeuBreadcrumbProps

export interface NeuBreadcrumbProps { items: readonly NeuBreadcrumbItem[]; separator?: string; expandLabel?: string; collapseLabel?: string; onSelected?: (item: NeuBreadcrumbItem) => void; }
