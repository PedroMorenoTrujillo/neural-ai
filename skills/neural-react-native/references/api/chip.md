# @neural-ui/react-native/chip

## NeuChip

export declare function NeuChip({ label, tone, selected, defaultSelected, onSelectedChange, selectable, removable, disabled, removeLabel, onRemoved, }: NeuChipProps): import("react").JSX.Element;

import { NeuChip } from "@neural-ui/react-native/chip";

| Name | Type | Required | Default expression |
| --- | --- | --- | --- |
| defaultSelected | boolean | no | false |
| disabled | boolean | no | false |
| label | string | yes | — |
| onRemoved | () => void | no | — |
| onSelectedChange | (value: boolean) => void | no | — |
| removable | boolean | no | false |
| removeLabel | string | no | 'Remove' |
| selectable | boolean | no | true |
| selected | boolean | no | — |
| tone | NeuTone | no | 'brand' |

## NeuChipProps

export interface NeuChipProps { label: string; tone?: NeuTone; selected?: boolean; defaultSelected?: boolean; onSelectedChange?: (value: boolean) => void; selectable?: boolean; removable?: boolean; disabled?: boolean; removeLabel?: string; onRemoved?: () => void; }
