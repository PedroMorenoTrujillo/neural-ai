# @neural-ui/react-native/alert

## NeuAlert

export declare function NeuAlert({ title, tone, variant, showIcon, svg, message, visible, defaultVisible, onVisibleChange, closable, closeLabel, onClosed, children, }: NeuAlertProps): import("react").JSX.Element;

import { NeuAlert } from "@neural-ui/react-native/alert";

| Name | Type | Required | Default expression |
| --- | --- | --- | --- |
| children | ReactNode | no | — |
| closable | boolean | no | false |
| closeLabel | string | no | 'Close' |
| defaultVisible | boolean | no | true |
| message | string | yes | — |
| onClosed | () => void | no | — |
| onVisibleChange | (value: boolean) => void | no | — |
| showIcon | boolean | no | true |
| svg | string | no | — |
| title | string | no | — |
| tone | NeuTone | no | 'info' |
| variant | NeuAlertVariant | no | 'soft' |
| visible | boolean | no | — |

## NeuAlertProps

export interface NeuAlertProps { title?: string; tone?: NeuTone; variant?: NeuAlertVariant; showIcon?: boolean; svg?: string; message: string; visible?: boolean; defaultVisible?: boolean; onVisibleChange?: (value: boolean) => void; closable?: boolean; closeLabel?: string; onClosed?: () => void; children?: ReactNode; }

## NeuAlertVariant

export type NeuAlertVariant = 'soft' | 'outline';
