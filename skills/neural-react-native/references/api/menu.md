# @neural-ui/react-native/menu

## NeuMenu

export declare function NeuMenu({ label, showTrigger, closeLabel, items, disabled, open, defaultOpen, onOpenChange, onActivated, }: NeuMenuProps): import("react").JSX.Element;

import { NeuMenu } from "@neural-ui/react-native/menu";

| Name | Type | Required | Default expression |
| --- | --- | --- | --- |
| closeLabel | string | no | 'Dismiss menu' |
| defaultOpen | boolean | no | false |
| disabled | boolean | no | false |
| items | readonly NeuOption[] | no | [] |
| label | string | yes | — |
| onActivated | (id: string) => void | no | — |
| onOpenChange | (v: boolean) => void | no | — |
| open | boolean | no | — |
| showTrigger | boolean | no | true |

## NeuMenuProps

export interface NeuMenuProps extends MenuChoices { showTrigger?: boolean; }
