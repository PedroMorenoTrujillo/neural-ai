# @neural-ui/react-native/progress-bar

## NeuProgressBar

export declare function NeuProgressBar({ label, value, max, tone, }: NeuProgressBarProps): import("react").JSX.Element;

import { NeuProgressBar } from "@neural-ui/react-native/progress-bar";

| Name | Type | Required | Default expression |
| --- | --- | --- | --- |
| label | string | yes | — |
| max | number | no | 100 |
| tone | NeuTone | no | 'brand' |
| value | number | no | 0 |

## NeuProgressBarProps

export interface NeuProgressBarProps { label: string; value?: number; max?: number; tone?: NeuTone; }
