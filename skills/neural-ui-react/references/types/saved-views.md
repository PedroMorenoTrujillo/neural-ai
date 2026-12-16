# @neural-ui/react/saved-views

Published declarations from `dist/saved-views.d.ts`. Import via the public package path.

```ts
export type SavedView<T> = {
    name: string;
    value: T;
};
export type SavedViewsProps<T> = {
    value: T;
    label: string;
    save?: string;
    onApply: (v: T) => void;
    views?: readonly SavedView<T>[];
    defaultViews?: readonly SavedView<T>[];
    onViewsChange?: (views: readonly SavedView<T>[]) => void;
    onShare?: (view: SavedView<T>) => void;
    removeLabel?: string;
    shareLabel?: string;
    duplicateLabel?: string;
    disabled?: boolean;
};
export declare function SavedViews<T>({ value, label, save, onApply, views: controlled, defaultViews, onViewsChange, onShare, removeLabel, shareLabel, duplicateLabel, disabled, }: SavedViewsProps<T>): import("react").JSX.Element;
```
