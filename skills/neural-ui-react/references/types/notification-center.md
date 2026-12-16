# @neural-ui/react/notification-center

Published declarations from `dist/notification-center.d.ts`. Import via the public package path.

```ts
export type NotificationItem = {
    id: string;
    text: string;
    read: boolean;
    title?: string;
    icon?: import('react').ReactNode;
    timestamp?: string;
    tone?: 'success' | 'warning' | 'danger' | 'info';
};
export type NotificationCenterProps = {
    items: readonly NotificationItem[];
    label: string;
    onRead: (id: string) => void;
    onRemove?: (id: string) => void;
    onReadAll?: () => void;
    onClear?: () => void;
    emptyLabel?: string;
    readAllLabel?: string;
    removeLabel?: string;
    clearLabel?: string;
    unreadLabel?: string;
};
export declare function NotificationCenter({ items, label, onRead, onRemove, onReadAll, onClear, emptyLabel, readAllLabel, removeLabel, clearLabel, unreadLabel, }: NotificationCenterProps): import("react").JSX.Element;
```
