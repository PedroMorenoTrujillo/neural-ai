# @neural-ui/react-native/rating

## NeuRating

export declare function NeuRating({ label, value, defaultValue, onValueChange, max, disabled, readonly, clearable, clearLabel, onTouch, }: NeuRatingProps): import("react").JSX.Element;

import { NeuRating } from "@neural-ui/react-native/rating";

| Name | Type | Required | Default expression |
| --- | --- | --- | --- |
| clearLabel | string | no | 'Clear rating' |
| clearable | boolean | no | true |
| defaultValue | number | no | 0 |
| disabled | boolean | no | false |
| label | string | yes | — |
| max | number | no | 5 |
| onTouch | () => void | no | — |
| onValueChange | (value: number) => void | no | — |
| readonly | boolean | no | false |
| value | number | no | — |

## NeuRatingProps

export interface NeuRatingProps { label: string; value?: number; defaultValue?: number; onValueChange?: (value: number) => void; max?: number; disabled?: boolean; readonly?: boolean; clearable?: boolean; clearLabel?: string; onTouch?: () => void; }
