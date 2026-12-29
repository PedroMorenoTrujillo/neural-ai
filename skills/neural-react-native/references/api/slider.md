# @neural-ui/react-native/slider

## NeuSlider

export declare function NeuSlider({ label, value, defaultValue, onValueChange, min, max, step, showButtons, disabled, readonly, haptic, increaseLabel, decreaseLabel, onTouch, }: NeuSliderProps): import("react").JSX.Element;

import { NeuSlider } from "@neural-ui/react-native/slider";

| Name | Type | Required | Default expression |
| --- | --- | --- | --- |
| decreaseLabel | string | no | 'Decrease' |
| defaultValue | number | no | 0 |
| disabled | boolean | no | false |
| haptic | Feedback | no | 'selection' |
| increaseLabel | string | no | 'Increase' |
| label | string | yes | — |
| max | number | no | 100 |
| min | number | no | 0 |
| onTouch | () => void | no | — |
| onValueChange | (value: number) => void | no | — |
| readonly | boolean | no | false |
| showButtons | boolean | no | true |
| step | number | no | 1 |
| value | number | no | — |

## NeuSliderProps

export interface NeuSliderProps { label: string; value?: number; defaultValue?: number; onValueChange?: (value: number) => void; min?: number; max?: number; step?: number; showButtons?: boolean; disabled?: boolean; readonly?: boolean; haptic?: Feedback; increaseLabel?: string; decreaseLabel?: string; onTouch?: () => void; }
