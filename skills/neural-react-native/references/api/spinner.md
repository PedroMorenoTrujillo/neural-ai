# @neural-ui/react-native/spinner

## NeuSpinner

export declare function NeuSpinner({ label, size, active, showLabel, tone, }: NeuSpinnerProps): import("react").JSX.Element;

import { NeuSpinner } from "@neural-ui/react-native/spinner";

| Name | Type | Required | Default expression |
| --- | --- | --- | --- |
| active | boolean | no | true |
| label | string | no | 'Loading' |
| showLabel | boolean | no | false |
| size | 'small' \| 'large' | no | 'small' |
| tone | NeuTone | no | 'brand' |

## NeuSpinnerProps

export interface NeuSpinnerProps { label?: string; size?: 'small' | 'large'; active?: boolean; showLabel?: boolean; tone?: NeuTone; }
