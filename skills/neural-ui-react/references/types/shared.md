# @neural-ui/react/shared

Published declarations from `dist/shared.d.ts`. Import via the public package path.

```ts
export type Tone = 'neutral' | 'brand' | 'success' | 'warning' | 'danger' | 'info';
export type Size = 'sm' | 'md' | 'lg';
export type State<T> = {
    value?: T;
    defaultValue?: T;
    onValueChange?: (value: T) => void;
};
export declare const cx: (...parts: (string | undefined | false)[]) => string;
export declare const clamp: (n: number, min?: number, max?: number) => number;
```
