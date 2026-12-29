# @neural-ui/react-native/button-group

## NeuButtonGroup

export declare function NeuButtonGroup({ label, items, tone, disabled, onActivated, }: NeuButtonGroupProps): import("react").JSX.Element | null;

import { NeuButtonGroup } from "@neural-ui/react-native/button-group";

| Name | Type | Required | Default expression |
| --- | --- | --- | --- |
| disabled | boolean | no | false |
| items | readonly NeuOption[] | no | [] |
| label | string | no | 'Actions' |
| onActivated | (id: string) => void | no | — |
| tone | NeuTone | no | 'brand' |

## NeuButtonGroupProps

export interface NeuButtonGroupProps { label?: string; items?: readonly NeuOption[]; tone?: NeuTone; disabled?: boolean; onActivated?: (id: string) => void; }
