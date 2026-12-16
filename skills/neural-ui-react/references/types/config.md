# @neural-ui/react/config

Published declarations from `dist/config.d.ts`. Import via the public package path.

```ts
import { type ReactNode } from 'react';
export type NeuralConfig = {
    locale?: string;
    timeZone?: string;
    /** Initial instant, in milliseconds since the Unix epoch. Serializable across SSR. */
    now?: number;
};
export declare function useNeuralConfig(): NeuralConfig;
export declare function NeuralProvider({ locale, timeZone, now, children, }: NeuralConfig & {
    children: ReactNode;
}): import("react").JSX.Element;
```
