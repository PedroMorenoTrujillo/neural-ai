# @neural-ui/react-native/calendar

## CalendarOptions

export interface CalendarOptions { min?: string; max?: string; locale?: string; previousLabel?: string; nextLabel?: string; previousYearLabel?: string; nextYearLabel?: string; previousYearsLabel?: string; nextYearsLabel?: string; }

## NeuCalendar

export declare function NeuCalendar({ label, value, defaultValue, onValueChange, month: controlled, defaultMonth, onMonthChange, locale, firstDay, min, max, disabled, readonly, previousLabel, nextLabel, previousYearLabel, nextYearLabel, previousYearsLabel, nextYearsLabel, events, showAgenda, editable, agendaLabel, emptyAgendaLabel, hasEventsLabel, addEventLabel, editEventLabel, deleteEventLabel, onEventCreateRequested, onEventEditRequested, onEventDeleteRequested, onTouch, }: NeuCalendarProps): import("react").JSX.Element;

import { NeuCalendar } from "@neural-ui/react-native/calendar";

| Name | Type | Required | Default expression |
| --- | --- | --- | --- |
| addEventLabel | string | no | 'Add event' |
| agendaLabel | string | no | 'Agenda' |
| defaultMonth | string | no | — |
| defaultValue | string | no | '' |
| deleteEventLabel | string | no | 'Delete' |
| disabled | boolean | no | false |
| editEventLabel | string | no | 'Edit' |
| editable | boolean | no | false |
| emptyAgendaLabel | string | no | 'No events on this day' |
| events | readonly NeuCalendarEvent[] | no | noEvents |
| firstDay | number | no | 1 |
| hasEventsLabel | string | no | 'Day with events' |
| label | string | no | 'Calendar' |
| locale | string | no | 'en' |
| max | string | no | '' |
| min | string | no | '' |
| month | string | no | — |
| nextLabel | string | no | 'Next month' |
| nextYearLabel | string | no | 'Next year' |
| nextYearsLabel | string | no | 'Next 12 years' |
| onEventCreateRequested | (date: string) => void | no | — |
| onEventDeleteRequested | (event: NeuCalendarEvent) => void | no | — |
| onEventEditRequested | (event: NeuCalendarEvent) => void | no | — |
| onMonthChange | (month: string) => void | no | — |
| onTouch | () => void | no | — |
| onValueChange | (date: string) => void | no | — |
| previousLabel | string | no | 'Previous month' |
| previousYearLabel | string | no | 'Previous year' |
| previousYearsLabel | string | no | 'Previous 12 years' |
| readonly | boolean | no | false |
| showAgenda | boolean | no | true |
| value | string | no | — |

## NeuCalendarEvent

export interface NeuCalendarEvent extends NeuOption { readonly date: string; }

## NeuCalendarProps

export interface NeuCalendarProps extends CalendarOptions { label?: string; value?: string; defaultValue?: string; onValueChange?: (date: string) => void; month?: string; defaultMonth?: string; onMonthChange?: (month: string) => void; firstDay?: number; disabled?: boolean; readonly?: boolean; events?: readonly NeuCalendarEvent[]; showAgenda?: boolean; editable?: boolean; agendaLabel?: string; emptyAgendaLabel?: string; hasEventsLabel?: string; addEventLabel?: string; editEventLabel?: string; deleteEventLabel?: string; onEventCreateRequested?: (date: string) => void; onEventEditRequested?: (event: NeuCalendarEvent) => void; onEventDeleteRequested?: (event: NeuCalendarEvent) => void; onTouch?: () => void; }

## formatDate

export declare function formatDate(date: string, locale: string, format: Intl.DateTimeFormatOptions, raw?: string): string;
