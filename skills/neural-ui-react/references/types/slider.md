# @neural-ui/react/slider

Published declarations from `dist/slider.d.ts`. Import via the public package path.

```ts
import { type ComponentPropsWithRef } from 'react';
export type SliderProps = Omit<ComponentPropsWithRef<'input'>, 'type' | 'children' | 'value' | 'defaultValue'> & {
    label: string;
    value?: number;
    defaultValue?: number;
    showTicks?: boolean;
    orientation?: 'horizontal' | 'vertical';
    showValue?: boolean;
    unit?: string;
    hint?: string;
    error?: string;
    onValueChange?: (value: number) => void;
};
export declare function Slider({ label, showTicks, orientation, showValue, unit, value, defaultValue, onValueChange, onChange, id, hint, error, min, max, className, ...props }: SliderProps): import("react").JSX.Element;
export type RangeSliderProps = {
    minStepsBetweenThumbs?: number;
    name?: string;
    id?: string;
    invalid?: boolean;
    required?: boolean;
    ariaLabel?: string;
    describedBy?: string;
    label: string;
    lowerLabel: string;
    upperLabel: string;
    showTicks?: boolean;
    orientation?: 'horizontal' | 'vertical';
    showValue?: boolean;
    unit?: string;
    min?: number;
    max?: number;
    step?: number;
    disabled?: boolean;
    readOnly?: boolean;
    value?: readonly [number, number];
    defaultValue?: readonly [number, number];
    onValueChange?: (value: readonly [number, number]) => void;
};
export declare function RangeSlider({ minStepsBetweenThumbs, name, id, invalid, required, ariaLabel, describedBy, label, lowerLabel, upperLabel, min, max, step, showTicks, orientation, showValue, unit, disabled, readOnly, ...state }: RangeSliderProps): import("react").JSX.Element;
```
