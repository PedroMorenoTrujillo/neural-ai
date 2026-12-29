# @neural-ui/react-native/toast

## NeuToast

export declare function NeuToast(props: NeuToastProps): import("react").JSX.Element;

import { NeuToast } from "@neural-ui/react-native/toast";

| Name | Type | Required | Default expression |
| --- | --- | --- | --- |
| actionLabel | string | no | '' |
| closeLabel | string | no | 'Dismiss' |
| defaultOpen | boolean | no | — |
| duration | number | no | 0 |
| message | string | yes | — |
| onAction | () => void | no | — |
| onDismissed | () => void | no | — |
| onOpenChange | (open: boolean) => void | no | — |
| open | boolean | no | — |
| tone | NeuTone | no | 'neutral' |

## NeuToastProps

export interface NeuToastProps extends OpenProps { message: string; duration?: number; closeLabel?: string; actionLabel?: string; tone?: NeuTone; onAction?: () => void; onDismissed?: () => void; }
