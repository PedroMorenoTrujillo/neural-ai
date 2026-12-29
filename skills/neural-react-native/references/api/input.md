# @neural-ui/react-native/input

## NeuInput

export declare function NeuInput(props: NeuInputProps): import("react").JSX.Element;

import { NeuInput } from "@neural-ui/react-native/input";

| Name | Type | Required | Default expression |
| --- | --- | --- | --- |
| defaultValue | string | no | — |
| disabled | boolean | no | — |
| error | string | no | — |
| hint | string | no | — |
| invalid | boolean | no | — |
| keyboardType | 'default' \| 'email-address' \| 'numeric' \| 'phone-pad' | no | — |
| label | string | yes | — |
| maxLength | number | no | — |
| onTouch | () => void | no | — |
| onValueChange | (text: string) => void | no | — |
| placeholder | string | no | — |
| readonly | boolean | no | — |
| required | boolean | no | — |
| requiredLabel | string | no | — |
| touched | boolean | no | — |
| value | string | no | — |

## NeuInputProps

export interface NeuInputProps extends TextFieldProps { keyboardType?: 'default' | 'email-address' | 'numeric' | 'phone-pad'; }
