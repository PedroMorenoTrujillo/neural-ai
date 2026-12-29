# @neural-ui/react-native/section-list

## NeuSectionList

export declare function NeuSectionList({ sections, height, itemHeight, headerHeight, stickyHeaders, loading, error, emptyLabel, refreshEnabled, refreshing, refreshLabel, onSelected, onRefresh, }: NeuSectionListProps): import("react").JSX.Element;

import { NeuSectionList } from "@neural-ui/react-native/section-list";

| Name | Type | Required | Default expression |
| --- | --- | --- | --- |
| emptyLabel | string | no | 'No items' |
| error | string | no | '' |
| headerHeight | number | no | — |
| height | number | no | 400 |
| itemHeight | number | no | — |
| loading | boolean | no | false |
| onRefresh | () => void | no | — |
| onSelected | (selection: NeuSectionListSelection) => void | no | — |
| refreshEnabled | boolean | no | false |
| refreshLabel | string | no | 'Refresh' |
| refreshing | boolean | no | false |
| sections | readonly NeuSectionListSection[] | no | [] |
| stickyHeaders | boolean | no | true |

## NeuSectionListProps

export interface NeuSectionListProps { sections?: readonly NeuSectionListSection[]; height?: number; itemHeight?: number; headerHeight?: number; stickyHeaders?: boolean; loading?: boolean; error?: string; emptyLabel?: string; refreshEnabled?: boolean; refreshing?: boolean; refreshLabel?: string; onSelected?: (selection: NeuSectionListSelection) => void; onRefresh?: () => void; }

## NeuSectionListSection

export interface NeuSectionListSection { readonly key: string; readonly title: string; readonly data: readonly NeuOption[]; }

## NeuSectionListSelection

export interface NeuSectionListSelection { readonly sectionKey: string; readonly itemId: string; }
