# @neural-ui/react-native/kanban

## NeuKanban

export declare function NeuKanban({ columns, cards, defaultCards, onCardsChange, current, defaultCurrent, onCurrentChange, onCardMove, readonly, moveLabel, emptyLabel, fullLabel, }: NeuKanbanProps): import("react").JSX.Element;

import { NeuKanban } from "@neural-ui/react-native/kanban";

| Name | Type | Required | Default expression |
| --- | --- | --- | --- |
| cards | readonly NeuKanbanCard[] | yes | — |
| columns | readonly NeuKanbanColumn[] | yes | — |
| current | string | no | — |
| defaultCards | never | no | — |
| defaultCurrent | string | no | '' |
| emptyLabel | string | no | 'No cards' |
| fullLabel | string | no | 'Full' |
| moveLabel | string | no | 'Move to' |
| onCardMove | (event: NeuKanbanMove) => void | no | — |
| onCardsChange | (cards: readonly NeuKanbanCard[]) => void | no | — |
| onCurrentChange | (id: string) => void | no | — |
| readonly | boolean | no | false |

| Name | Type | Required | Default expression |
| --- | --- | --- | --- |
| cards | never | no | — |
| columns | readonly NeuKanbanColumn[] | yes | — |
| current | string | no | — |
| defaultCards | readonly NeuKanbanCard[] | yes | — |
| defaultCurrent | string | no | '' |
| emptyLabel | string | no | 'No cards' |
| fullLabel | string | no | 'Full' |
| moveLabel | string | no | 'Move to' |
| onCardMove | (event: NeuKanbanMove) => void | no | — |
| onCardsChange | (cards: readonly NeuKanbanCard[]) => void | no | — |
| onCurrentChange | (id: string) => void | no | — |
| readonly | boolean | no | false |

## NeuKanbanCard

export interface NeuKanbanCard { readonly id: string; readonly column: string; readonly title: string; readonly description?: string; readonly tag?: string; readonly disabled?: boolean; }

## NeuKanbanColumn

export interface NeuKanbanColumn { readonly id: string; readonly label: string; readonly limit?: number; }

## NeuKanbanMove

export interface NeuKanbanMove { readonly id: string; readonly from: string; readonly to: string; }

## NeuKanbanProps

export type NeuKanbanProps = { columns: readonly NeuKanbanColumn[]; onCardsChange?: (cards: readonly NeuKanbanCard[]) => void; current?: string; defaultCurrent?: string; onCurrentChange?: (id: string) => void; onCardMove?: (event: NeuKanbanMove) => void; readonly?: boolean; moveLabel?: string; emptyLabel?: string; fullLabel?: string; } & ({ cards: readonly NeuKanbanCard[]; defaultCards?: never; } | { cards?: never; defaultCards: readonly NeuKanbanCard[]; });
