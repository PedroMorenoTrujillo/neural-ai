# @neural-ui/react-native/context-menu

## NeuContextMenu

export declare function NeuContextMenu({ label, items, hint, actionsLabel, closeLabel, disabled, open, defaultOpen, onOpenChange, onActivated, onPressed, children, }: NeuContextMenuProps): import("react").JSX.Element;

import { NeuContextMenu } from "@neural-ui/react-native/context-menu";

| Name | Type | Required | Default expression |
| --- | --- | --- | --- |
| actionsLabel | string | no | 'Actions' |
| children | ReactNode | no | — |
| closeLabel | string | no | 'Dismiss actions' |
| defaultOpen | boolean | no | false |
| disabled | boolean | no | false |
| hint | string | no | 'Long press for actions' |
| items | readonly NeuOption[] | no | [] |
| label | string | yes | — |
| onActivated | (id: string) => void | no | — |
| onOpenChange | (v: boolean) => void | no | — |
| onPressed | () => void | no | — |
| open | boolean | no | — |

## NeuContextMenuProps

export interface NeuContextMenuProps extends MenuChoices { hint?: string; actionsLabel?: string; onPressed?: () => void; children?: ReactNode; }
