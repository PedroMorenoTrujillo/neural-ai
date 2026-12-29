# @neural-ui/react-native/input-mask

## NeuInputMask

export declare function NeuInputMask(props: NeuInputMaskProps): import("react").JSX.Element;

import { NeuInputMask } from "@neural-ui/react-native/input-mask";

| Name | Type | Required | Default expression |
| --- | --- | --- | --- |
| defaultValue | string | no | — |
| disabled | boolean | no | — |
| error | string | no | — |
| hint | string | no | — |
| invalid | boolean | no | — |
| keyboardType | 'default' \| 'numeric' \| 'phone-pad' | no | — |
| label | string | yes | — |
| mask | string | yes | — |
| onTouch | () => void | no | — |
| onValueChange | (text: string) => void | no | — |
| readonly | boolean | no | — |
| required | boolean | no | — |
| requiredLabel | string | no | — |
| touched | boolean | no | — |
| value | string | no | — |

## NeuInputMaskProps

export interface NeuInputMaskProps extends NeuTextControlProps { mask: string; keyboardType?: 'default' | 'numeric' | 'phone-pad'; }

## formatMask

export declare function formatMask(value: string, mask: string): { raw: string; display: string; };
