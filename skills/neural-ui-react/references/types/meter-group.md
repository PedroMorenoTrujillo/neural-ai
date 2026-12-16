# @neural-ui/react/meter-group

Published declarations from `dist/meter-group.d.ts`. Import via the public package path.

```ts
export type MeterGroupProps = {
    label: string;
    items: readonly {
        label: string;
        value: number;
        color?: string;
    }[];
    total?: number;
    height?: number;
    rounded?: boolean;
    showLegend?: boolean;
};
export declare function MeterGroup({ label, items, total, height, rounded, showLegend, }: MeterGroupProps): import("react").JSX.Element;
```
