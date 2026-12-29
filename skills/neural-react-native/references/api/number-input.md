# @neural-ui/react-native/number-input

## NeuNumberInput

export declare function NeuNumberInput({ label, value: controlled, defaultValue, onValueChange, onTouch, min, max, step, disabled, readonly, decreaseLabel, increaseLabel, }: NeuNumberInputProps): import("react").JSX.Element;

import { NeuNumberInput } from "@neural-ui/react-native/number-input";

| Name | Type | Required | Default expression |
| --- | --- | --- | --- |
| decreaseLabel | string | no | 'Decrease' |
| defaultValue | number | no | 0 |
| disabled | boolean | no | false |
| increaseLabel | string | no | 'Increase' |
| label | string | yes | — |
| max | number | no | 100 |
| min | number | no | 0 |
| onTouch | () => void | no | — |
| onValueChange | (v: number) => void | no | — |
| readonly | boolean | no | false |
| step | number | no | 1 |
| value | number | no | — |

## NeuNumberInputProps

export interface NeuNumberInputProps { label: string; value?: number; defaultValue?: number; onValueChange?: (v: number) => void; onTouch?: () => void; min?: number; max?: number; step?: number; disabled?: boolean; readonly?: boolean; decreaseLabel?: string; increaseLabel?: string; }
