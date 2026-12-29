# @neural-ui/react-native/scheduler

## NeuScheduler

export declare function NeuScheduler({ date, defaultDate, onDateChange, events, locale, firstDay, view, selection, defaultSelection, onSelectionChange, onSelected, previousLabel, nextLabel, emptyLabel, }: NeuSchedulerProps): import("react").JSX.Element;

import { NeuScheduler } from "@neural-ui/react-native/scheduler";

| Name | Type | Required | Default expression |
| --- | --- | --- | --- |
| date | string | no | — |
| defaultDate | string | no | (0, calendar_dates_1.todayISO)() |
| defaultSelection | string | no | '' |
| emptyLabel | string | no | 'No events' |
| events | readonly NeuSchedulerEvent[] | yes | — |
| firstDay | 0 \| 1 | no | 1 |
| locale | string | no | 'en' |
| nextLabel | string | no | 'Next week' |
| onDateChange | (date: string) => void | no | — |
| onSelected | (event: NeuSchedulerEvent) => void | no | — |
| onSelectionChange | (id: string) => void | no | — |
| previousLabel | string | no | 'Previous week' |
| selection | string | no | — |
| view | 'auto' \| 'day' \| 'week' | no | 'auto' |

## NeuSchedulerEvent

export interface NeuSchedulerEvent { readonly id: string; readonly title: string; readonly date: string; readonly start: string; readonly end: string; readonly detail?: string; }

## NeuSchedulerProps

export interface NeuSchedulerProps { date?: string; defaultDate?: string; onDateChange?: (date: string) => void; events: readonly NeuSchedulerEvent[]; locale?: string; firstDay?: 0 | 1; view?: 'auto' | 'day' | 'week'; selection?: string; defaultSelection?: string; onSelectionChange?: (id: string) => void; onSelected?: (event: NeuSchedulerEvent) => void; previousLabel?: string; nextLabel?: string; emptyLabel?: string; }
