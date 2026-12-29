# @neural-ui/react-native/notification-center

## NeuNotificationCenter

export declare function NeuNotificationCenter({ label, items, readIds, defaultReadIds, onReadIdsChange, disabled, markAllLabel, unreadLabel, emptyLabel, onActivated, }: NeuNotificationCenterProps): import("react").JSX.Element;

import { NeuNotificationCenter } from "@neural-ui/react-native/notification-center";

| Name | Type | Required | Default expression |
| --- | --- | --- | --- |
| defaultReadIds | readonly string[] | no | [] |
| disabled | boolean | no | false |
| emptyLabel | string | no | 'No notifications' |
| items | readonly NeuOption[] | no | [] |
| label | string | no | 'Notifications' |
| markAllLabel | string | no | 'Mark all read' |
| onActivated | (id: string) => void | no | — |
| onReadIdsChange | (v: readonly string[]) => void | no | — |
| readIds | readonly string[] | no | — |
| unreadLabel | string | no | 'Unread' |

## NeuNotificationCenterProps

export interface NeuNotificationCenterProps { label?: string; items?: readonly NeuOption[]; readIds?: readonly string[]; defaultReadIds?: readonly string[]; onReadIdsChange?: (v: readonly string[]) => void; disabled?: boolean; markAllLabel?: string; unreadLabel?: string; emptyLabel?: string; onActivated?: (id: string) => void; }
