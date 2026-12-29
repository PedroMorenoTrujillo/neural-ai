# @neural-ui/react-native/dashboard-grid

## NeuDashboardGrid

export declare function NeuDashboardGrid({ order, defaultOrder, onOrderChange, columns, minTileWidth, framed, editing, earlierLabel, laterLabel, children, }: NeuDashboardGridProps): import("react").JSX.Element;

import { NeuDashboardGrid } from "@neural-ui/react-native/dashboard-grid";

| Name | Type | Required | Default expression |
| --- | --- | --- | --- |
| children | ReactNode | no | — |
| columns | number | no | 4 |
| defaultOrder | readonly string[] | no | [] |
| earlierLabel | string | no | 'Move earlier' |
| editing | boolean | no | false |
| framed | boolean | no | true |
| laterLabel | string | no | 'Move later' |
| minTileWidth | number | no | 160 |
| onOrderChange | (ids: readonly string[]) => void | no | — |
| order | readonly string[] | no | — |

## NeuDashboardGridProps

export interface NeuDashboardGridProps { order?: readonly string[]; defaultOrder?: readonly string[]; onOrderChange?: (ids: readonly string[]) => void; columns?: number; minTileWidth?: number; framed?: boolean; editing?: boolean; earlierLabel?: string; laterLabel?: string; children?: ReactNode; }

## NeuDashboardTile

export declare function NeuDashboardTile({ children }: NeuDashboardTileProps): import("react").JSX.Element;

import { NeuDashboardTile } from "@neural-ui/react-native/dashboard-grid";

| Name | Type | Required | Default expression |
| --- | --- | --- | --- |
| children | ReactNode | no | — |
| id | string | yes | — |
| label | string | yes | — |
| span | number | no | — |

## NeuDashboardTileProps

export interface NeuDashboardTileProps { id: string; label: string; span?: number; children?: ReactNode; }
