# @neural-ui/react-native/toolbar

## NeuToolbar

export declare function NeuToolbar({ label, actions, disabled, onActivated, children, }: NeuToolbarProps): import("react").JSX.Element;

import { NeuToolbar } from "@neural-ui/react-native/toolbar";

| Name | Type | Required | Default expression |
| --- | --- | --- | --- |
| actions | readonly NeuToolbarAction[] | no | [] |
| children | ReactNode | no | — |
| disabled | boolean | no | false |
| label | string | no | 'Toolbar' |
| onActivated | (id: string) => void | no | — |

## NeuToolbarAction

export interface NeuToolbarAction extends NeuOption { readonly svg?: string; }

## NeuToolbarProps

export interface NeuToolbarProps { label?: string; actions?: readonly NeuToolbarAction[]; disabled?: boolean; onActivated?: (id: string) => void; children?: ReactNode; }
