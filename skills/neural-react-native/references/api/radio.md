# @neural-ui/react-native/radio

## NeuRadioGroup

export declare function NeuRadioGroup({ label, options, value, defaultValue, onValueChange, disabled, readonly, invalid, error, onTouch, haptic, }: NeuRadioGroupProps): import("react").JSX.Element;

import { NeuRadioGroup } from "@neural-ui/react-native/radio";

| Name | Type | Required | Default expression |
| --- | --- | --- | --- |
| defaultValue | string | no | '' |
| disabled | boolean | no | false |
| error | string | no | — |
| haptic | Feedback | no | 'selection' |
| invalid | boolean | no | false |
| label | string | yes | — |
| onTouch | () => void | no | — |
| onValueChange | (value: string) => void | no | — |
| options | readonly NeuOption[] | no | [] |
| readonly | boolean | no | false |
| touched | boolean | no | — |
| value | string | no | — |

## NeuRadioGroupProps

export interface NeuRadioGroupProps { label: string; options?: readonly NeuOption[]; value?: string; defaultValue?: string; onValueChange?: (value: string) => void; disabled?: boolean; readonly?: boolean; invalid?: boolean; touched?: boolean; error?: string; onTouch?: () => void; haptic?: Feedback; }
