# @neural-ui/react-native/avatar

## NeuAvatar

export declare function NeuAvatar(props: NeuAvatarProps): import("react").JSX.Element;

import { NeuAvatar } from "@neural-ui/react-native/avatar";

| Name | Type | Required | Default expression |
| --- | --- | --- | --- |
| label | string | yes | — |
| size | NeuSize | no | — |
| tone | NeuTone | no | — |
| uri | string | no | — |

## NeuAvatarProps

export interface NeuAvatarProps { label: string; uri?: string; tone?: NeuTone; size?: NeuSize; }
