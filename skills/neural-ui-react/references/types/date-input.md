# @neural-ui/react/date-input

Published declarations from `dist/date-input.d.ts`. Import via the public package path.

```ts
import { type ComponentPropsWithRef } from 'react';
export type NativeDateInputProps = Omit<ComponentPropsWithRef<'input'>, 'type' | 'children'> & {
    label: string;
    hint?: string;
    error?: string;
};
export declare function NativeDateInput({ label, hint, error, id, className, 'aria-describedby': described, ...props }: NativeDateInputProps): import("react").JSX.Element;
import { type State } from './shared.js';
type DateLabels = {
    clear: string;
    open: string;
    previous: string;
    next: string;
    invalid: string;
};
export type DateInputProps = State<string> & {
    label: string;
    id?: string;
    name?: string;
    locale?: 'es' | 'en' | 'es-ES' | 'en-US' | 'fr' | 'de';
    controlSize?: 'sm' | 'md' | 'lg';
    presentation?: 'inline' | 'overlay';
    firstDayOfWeek?: number;
    invalid?: boolean;
    ariaLabel?: string;
    describedBy?: string;
    placeholder?: string;
    step?: number;
    yearRange?: number;
    dateFormat?: 'short' | 'medium' | 'long' | 'full' | 'numeric';
    labels?: Partial<DateLabels>;
    includeTime?: boolean;
    /** Civil ISO dates, HH:mm for time, and comma-separated ISO dates for multiple. */
    mode?: 'date' | 'month' | 'year' | 'range' | 'multiple' | 'time' | 'datetime';
    showWeekNumbers?: boolean;
    showMonthYearPicker?: boolean;
    showFooter?: boolean;
    endValue?: string;
    defaultEndValue?: string;
    onEndValueChange?: (value: string) => void;
    presets?: readonly {
        label: string;
        start: string;
        end: string;
    }[];
    staticLabel?: boolean;
    hint?: string;
    error?: string;
    /** Civil dates (YYYY-MM-DD) unavailable for selection as days or range endpoints. */
    disabledDates?: readonly string[];
    min?: string;
    max?: string;
    required?: boolean;
    disabled?: boolean;
    readOnly?: boolean;
};
export declare function DateInput({ label, id, name, locale: localeProp, controlSize, presentation, firstDayOfWeek, invalid: externalInvalid, ariaLabel, describedBy, placeholder, step: minuteStep, yearRange, dateFormat, labels, hint, error, min, max, disabledDates, required, disabled, readOnly, mode, showWeekNumbers, showMonthYearPicker, showFooter, endValue, defaultEndValue, onEndValueChange, presets, includeTime: withTime, staticLabel, ...state }: DateInputProps): import("react").JSX.Element;
export {};
```
