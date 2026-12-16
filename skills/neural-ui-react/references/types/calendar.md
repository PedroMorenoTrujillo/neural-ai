# @neural-ui/react/calendar

Published declarations from `dist/calendar.d.ts`. Import via the public package path.

```ts
import type { State } from './shared.js';
export type CalendarEvent = {
    id: string;
    date: string;
    title: string;
    meta?: string;
    description?: string;
    tone?: 'brand' | 'neutral' | 'info' | 'success' | 'warning' | 'danger';
};
export type CalendarProps = State<string> & {
    renderEvent?: (event: CalendarEvent) => React.ReactNode;
    month: string;
    locale?: string;
    previous?: string;
    next?: string;
    todayLabel?: string;
    today?: string;
    firstDayOfWeek?: number;
    showHeader?: boolean;
    events?: readonly CalendarEvent[];
    maxVisibleEvents?: number;
    onEventClick?: (event: CalendarEvent) => void;
    view?: 'month' | 'week' | 'day';
    onMonthChange?: (month: string) => void;
};
export declare function Calendar({ renderEvent, month, locale: localeProp, previous, next, todayLabel, today: todayProp, firstDayOfWeek, showHeader, events, maxVisibleEvents, onEventClick, view, onMonthChange, ...state }: CalendarProps): import("react").JSX.Element;
```
