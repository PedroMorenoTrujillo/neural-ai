# @neural-ui/react/kanban

Published declarations from `dist/kanban.d.ts`. Import via the public package path.

```ts
import type { State } from './shared.js';
export type TaskCard = {
    id: string;
    title: string;
    column: string;
    priority?: 'low' | 'medium' | 'high' | 'urgent';
    tags?: readonly string[];
    assignee?: string;
    disabled?: boolean;
    description?: string;
    meta?: string;
    dueDate?: string;
};
export type KanbanMove = {
    action: 'target' | 'cancel' | 'request';
    card: TaskCard;
    column: string;
    position: number;
};
export type KanbanProps = State<readonly TaskCard[]> & {
    columns: readonly string[];
    moveLabel?: string;
    up?: string;
    down?: string;
    instructions?: string;
    moveAnnouncement?: (move: KanbanMove) => string;
    invalidLabel?: string;
    emptyLabel?: string;
    columnWidth?: number;
    showCounts?: boolean;
    showWipLimit?: boolean;
    showSelect?: boolean;
    limits?: Readonly<Record<string, number>>;
    colors?: Readonly<Record<string, string>>;
};
export declare function Kanban({ columns, moveLabel, up, down, instructions, moveAnnouncement, invalidLabel, emptyLabel, columnWidth, showCounts, showWipLimit, showSelect, limits, colors, ...state }: KanbanProps): import("react").JSX.Element;
```
