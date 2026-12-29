# @neural-ui/react-native/checkbox

## NeuCheckbox

export declare function NeuCheckbox({ label, labelPosition, checked, defaultChecked, onCheckedChange, disabled, readonly, invalid, error, onTouch, haptic, }: NeuCheckboxProps): import("react").JSX.Element;

import { NeuCheckbox } from "@neural-ui/react-native/checkbox";

| Name | Type | Required | Default expression |
| --- | --- | --- | --- |
| checked | boolean | no | — |
| defaultChecked | boolean | no | false |
| disabled | boolean | no | false |
| error | string | no | — |
| haptic | Feedback | no | 'selection' |
| invalid | boolean | no | false |
| label | string | yes | — |
| labelPosition | 'left' \| 'right' | no | 'right' |
| onCheckedChange | (value: boolean) => void | no | — |
| onTouch | () => void | no | — |
| readonly | boolean | no | false |
| touched | boolean | no | — |

## NeuCheckboxProps

export interface NeuCheckboxProps { label: string; labelPosition?: 'left' | 'right'; checked?: boolean; defaultChecked?: boolean; onCheckedChange?: (value: boolean) => void; disabled?: boolean; readonly?: boolean; invalid?: boolean; touched?: boolean; error?: string; onTouch?: () => void; haptic?: Feedback; }
