# @neural-ui/react-native/switch

## NeuSwitch

export declare function NeuSwitch({ label, labelPosition, size, hint, checked, defaultChecked, onCheckedChange, disabled, readonly, invalid, error, onTouch, haptic, }: NeuSwitchProps): import("react").JSX.Element;

import { NeuSwitch } from "@neural-ui/react-native/switch";

| Name | Type | Required | Default expression |
| --- | --- | --- | --- |
| checked | boolean | no | — |
| defaultChecked | boolean | no | false |
| disabled | boolean | no | false |
| error | string | no | — |
| haptic | Feedback | no | 'selection' |
| hint | string | no | '' |
| invalid | boolean | no | false |
| label | string | yes | — |
| labelPosition | 'left' \| 'right' | no | 'left' |
| onCheckedChange | (value: boolean) => void | no | — |
| onTouch | () => void | no | — |
| readonly | boolean | no | false |
| size | NeuSize | no | 'md' |
| touched | boolean | no | — |

## NeuSwitchProps

export interface NeuSwitchProps extends NeuCheckboxProps { size?: NeuSize; hint?: string; }
