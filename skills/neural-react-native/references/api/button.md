# @neural-ui/react-native/button

## NeuButton

export declare function NeuButton({ label, accessibilityLabel, variant, tone, size, fullWidth, disabled, loading, haptic, onPressed, }: NeuButtonProps): import("react").JSX.Element;

import { NeuButton } from "@neural-ui/react-native/button";

| Name | Type | Required | Default expression |
| --- | --- | --- | --- |
| accessibilityLabel | string | no | — |
| disabled | boolean | no | false |
| fullWidth | boolean | no | false |
| haptic | Feedback | no | 'press' |
| label | string | yes | — |
| loading | boolean | no | false |
| onPressed | (event: GestureResponderEvent) => void | no | — |
| size | NeuSize | no | 'md' |
| tone | NeuTone | no | 'brand' |
| variant | NeuVariant | no | 'solid' |

## NeuButtonProps

export interface NeuButtonProps { label: string; accessibilityLabel?: string; variant?: NeuVariant; tone?: NeuTone; size?: NeuSize; fullWidth?: boolean; disabled?: boolean; loading?: boolean; haptic?: Feedback; onPressed?: (event: GestureResponderEvent) => void; }
