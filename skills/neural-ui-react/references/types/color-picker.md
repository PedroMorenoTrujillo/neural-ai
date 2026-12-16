# @neural-ui/react/color-picker

Published declarations from `dist/color-picker.d.ts`. Import via the public package path.

```ts
import { type ComponentPropsWithRef } from 'react';
declare const formats: readonly ["HEX", "RGB", "HSL", "OKLCH", "HSV"];
type Format = (typeof formats)[number];
export type ColorPickerProps = Omit<ComponentPropsWithRef<'input'>, 'type' | 'children'> & {
    label: string;
    hideLabel?: boolean;
    defaultMode?: Format;
    showChannels?: boolean;
    hint?: string;
    error?: string;
    swatches?: readonly string[];
    showAlpha?: boolean;
    opacity?: number;
    defaultOpacity?: number;
    onOpacityChange?: (value: number) => void;
    eyeDropper?: boolean;
    locale?: 'es' | 'en';
};
export declare function ColorPicker({ label, hideLabel, defaultMode, showChannels, hint, error, id, className, ref, swatches, locale: localeProp, showAlpha, opacity, defaultOpacity, onOpacityChange, eyeDropper, 'aria-describedby': described, ...props }: ColorPickerProps): import("react").JSX.Element;
export {};
```
