# @neural-ui/react/timeline

Published declarations from `dist/timeline.d.ts`. Import via the public package path.

```ts
export declare function Timeline({ items, align, density, label, reverse, }: {
    align?: 'left' | 'right' | 'alternate';
    density?: 'normal' | 'compact' | 'relaxed';
    label?: string;
    reverse?: boolean;
    items: readonly {
        id: string;
        title: string;
        time: string;
        tone?: 'neutral' | 'info' | 'success' | 'warning' | 'danger';
        icon?: import('react').ReactNode;
        description?: import('react').ReactNode;
    }[];
}): import("react").JSX.Element;
```
