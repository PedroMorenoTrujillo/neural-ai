# @neural-ui/react-native/speed-dial

## NeuSpeedDial

export declare function NeuSpeedDial(props: NeuSpeedDialProps): import("react").JSX.Element;

import { NeuSpeedDial } from "@neural-ui/react-native/speed-dial";

| Name | Type | Required | Default expression |
| --- | --- | --- | --- |
| actions | readonly NeuSpeedDialAction[] | no | [] |
| defaultOpen | boolean | no | — |
| disabled | boolean | no | false |
| label | string | no | 'Quick actions' |
| onActivated | (id: string) => void | no | — |
| onOpenChange | (open: boolean) => void | no | — |
| open | boolean | no | — |

## NeuSpeedDialAction

export interface NeuSpeedDialAction extends NeuOption { readonly svg?: string; }

## NeuSpeedDialProps

export interface NeuSpeedDialProps extends OpenProps { label?: string; actions?: readonly NeuSpeedDialAction[]; disabled?: boolean; onActivated?: (id: string) => void; }
