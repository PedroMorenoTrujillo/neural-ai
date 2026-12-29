# @neural-ui/react-native/textarea

## NeuTextarea

export declare function NeuTextarea(props: NeuTextareaProps): import("react").JSX.Element;

import { NeuTextarea } from "@neural-ui/react-native/textarea";

| Name | Type | Required | Default expression |
| --- | --- | --- | --- |
| defaultValue | string | no | — |
| disabled | boolean | no | — |
| error | string | no | — |
| hint | string | no | — |
| invalid | boolean | no | — |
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

## NeuTextareaProps

export type NeuTextareaProps = TextFieldProps;
