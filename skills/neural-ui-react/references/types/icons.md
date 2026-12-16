# @neural-ui/react/icons

Published declarations from `dist/icons.d.ts`. Import via the public package path.

```ts
import { type ReactNode } from 'react';
export type IconContext = {
    key: string;
    size: number;
    strokeWidth: number;
    label: string | null;
};
export type IconResolver = (key: string, size: number, context: IconContext) => ReactNode;
export declare const IconProvider: import("react").Context<IconResolver | undefined>;
export type IconProps = {
    name: string;
    size?: number;
    strokeWidth?: number;
    label?: string;
};
export declare function Icon({ name, size, strokeWidth, label, }: IconProps): import("react").JSX.Element | null;
```
