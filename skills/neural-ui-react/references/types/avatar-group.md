# @neural-ui/react/avatar-group

Published declarations from `dist/avatar-group.d.ts`. Import via the public package path.

```ts
import { Avatar } from './avatar.js';
export declare function AvatarGroup({ children, people, max, label, size, 'aria-labelledby': labelledBy, }: {
    children?: React.ReactNode;
    people?: readonly {
        name: string;
        color?: import('react').ComponentProps<typeof Avatar>['color'];
        src?: string;
    }[];
    max?: number;
    label: string;
    size?: import('react').ComponentProps<typeof Avatar>['size'];
    'aria-labelledby'?: string;
}): import("react").JSX.Element;
```
