# @neural-ui/react-native/password

## NeuPassword

export declare function NeuPassword(props: NeuPasswordProps): import("react").JSX.Element;

import { NeuPassword } from "@neural-ui/react-native/password";

| Name | Type | Required | Default expression |
| --- | --- | --- | --- |
| defaultRevealed | boolean | no | — |
| defaultValue | string | no | — |
| disabled | boolean | no | — |
| error | string | no | — |
| hideLabel | string | no | — |
| hint | string | no | — |
| invalid | boolean | no | — |
| label | string | yes | — |
| onRevealedChange | (v: boolean) => void | no | — |
| onTouch | () => void | no | — |
| onValueChange | (text: string) => void | no | — |
| readonly | boolean | no | — |
| required | boolean | no | — |
| requiredLabel | string | no | — |
| revealed | boolean | no | — |
| showLabel | string | no | — |
| touched | boolean | no | — |
| value | string | no | — |

## NeuPasswordProps

export interface NeuPasswordProps extends NeuTextControlProps { revealed?: boolean; defaultRevealed?: boolean; onRevealedChange?: (v: boolean) => void; showLabel?: string; hideLabel?: string; }
