# @neural-ui/react-native/icon-button

## NeuIconButton

export declare function NeuIconButton({ label, svg, variant, tone, disabled, loading, haptic, onPressed, }: NeuIconButtonProps): import("react").JSX.Element;

import { NeuIconButton } from "@neural-ui/react-native/icon-button";

| Name | Type | Required | Default expression |
| --- | --- | --- | --- |
| disabled | boolean | no | false |
| haptic | Feedback | no | 'press' |
| label | string | yes | — |
| loading | boolean | no | false |
| onPressed | (event: GestureResponderEvent) => void | no | — |
| svg | string | yes | — |
| tone | NeuTone | no | 'brand' |
| variant | NeuVariant | no | 'tonal' |

## NeuIconButtonProps

export interface NeuIconButtonProps extends Omit<NeuButtonProps, 'size' | 'fullWidth' | 'accessibilityLabel'> { svg: string; }
