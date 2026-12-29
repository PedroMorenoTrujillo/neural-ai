# @neural-ui/react-native/toggle-button-group

## NeuToggleButtonGroup

export declare function NeuToggleButtonGroup({ label, options, tone, disabled, value, defaultValue, multiple, onTouch, onValueChange, }: NeuToggleButtonGroupProps): import("react").JSX.Element | null;

import { NeuToggleButtonGroup } from "@neural-ui/react-native/toggle-button-group";

| Name | Type | Required | Default expression |
| --- | --- | --- | --- |
| defaultValue | readonly string[] | no | [] |
| disabled | boolean | no | false |
| label | string | yes | — |
| multiple | boolean | no | false |
| onTouch | () => void | no | — |
| onValueChange | (value: readonly string[]) => void | no | — |
| options | readonly NeuOption[] | no | [] |
| tone | NeuTone | no | 'brand' |
| value | readonly string[] | no | — |

## NeuToggleButtonGroupProps

export interface NeuToggleButtonGroupProps { label: string; options?: readonly NeuOption[]; tone?: NeuTone; disabled?: boolean; value?: readonly string[]; defaultValue?: readonly string[]; multiple?: boolean; onTouch?: () => void; onValueChange?: (value: readonly string[]) => void; }
