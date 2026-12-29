# @neural-ui/react-native/pagination

## NeuPagination

export declare function NeuPagination({ total, pageSize, page, defaultPage, onPageChange, maxVisible, emptyLabel, pageLabel, previousLabel, nextLabel, }: NeuPaginationProps): import("react").JSX.Element;

import { NeuPagination } from "@neural-ui/react-native/pagination";

| Name | Type | Required | Default expression |
| --- | --- | --- | --- |
| defaultPage | number | no | 1 |
| emptyLabel | string | no | 'No pages' |
| maxVisible | number | no | 7 |
| nextLabel | string | no | 'Next page' |
| onPageChange | (n: number) => void | no | — |
| page | number | no | — |
| pageLabel | string | no | 'Page' |
| pageSize | number | no | 10 |
| previousLabel | string | no | 'Previous page' |
| total | number | yes | — |

## NeuPaginationProps

export interface NeuPaginationProps { total: number; pageSize?: number; page?: number; defaultPage?: number; onPageChange?: (n: number) => void; maxVisible?: number; emptyLabel?: string; pageLabel?: string; previousLabel?: string; nextLabel?: string; }
