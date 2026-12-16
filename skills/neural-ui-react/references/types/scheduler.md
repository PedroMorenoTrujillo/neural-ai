# @neural-ui/react/scheduler

Published declarations from `dist/scheduler.d.ts`. Import via the public package path.

```ts
import { type TimedAppointment, type WeeklySeries } from './appointment-time.js';
export { appointmentInstant, localMinute, weeklyAppointments, type TimedAppointment, type WeeklySeries, } from './appointment-time.js';
export type Appointment = {
    id: string;
    date: string;
    time: string;
    title: string;
};
export type SchedulerChange = {
    type: 'create';
    event: Omit<TimedAppointment, 'id'>;
} | {
    type: 'update';
    event: TimedAppointment;
} | {
    type: 'remove';
    id: string;
};
export type SchedulerProps = {
    date: string;
    timeZone?: string;
    locale?: 'es' | 'en';
    label: string;
    renderEvent?: (event: TimedAppointment) => React.ReactNode;
    events: readonly (Appointment | TimedAppointment)[];
    series?: readonly WeeklySeries[];
    view?: 'day' | 'week';
    readOnly?: boolean;
    onSelect?: (event: Appointment) => void;
    onDateChange?: (date: string) => void;
    onViewChange?: (view: 'day' | 'week') => void;
    onEventChange?: (proposal: SchedulerChange) => void;
    onSeriesChange?: (series: WeeklySeries) => void;
};
export declare function Scheduler({ renderEvent, date, locale: localeProp, label, timeZone: timeZoneProp, events, series, view, readOnly, onDateChange, onViewChange, onSelect, onEventChange, onSeriesChange, }: SchedulerProps): import("react").JSX.Element;
```
