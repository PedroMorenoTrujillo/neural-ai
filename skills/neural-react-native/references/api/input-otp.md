# @neural-ui/react-native/input-otp

## NeuInputOtp

export declare function NeuInputOtp(props: NeuInputOtpProps): import("react").JSX.Element;

import { NeuInputOtp } from "@neural-ui/react-native/input-otp";

| Name | Type | Required | Default expression |
| --- | --- | --- | --- |
| defaultValue | string | no | — |
| disabled | boolean | no | — |
| error | string | no | — |
| hint | string | no | — |
| invalid | boolean | no | — |
| label | string | yes | — |
| length | number | no | — |
| onCompleted | (value: string) => void | no | — |
| onTouch | () => void | no | — |
| onValueChange | (text: string) => void | no | — |
| readonly | boolean | no | — |
| required | boolean | no | — |
| requiredLabel | string | no | — |
| touched | boolean | no | — |
| value | string | no | — |

## NeuInputOtpProps

export interface NeuInputOtpProps extends NeuTextControlProps { length?: number; onCompleted?: (value: string) => void; }
