# @neural-ui/react-native/modal

## NeuModal

export declare function NeuModal(props: NeuModalProps): import("react").JSX.Element;

import { NeuModal } from "@neural-ui/react-native/modal";

| Name | Type | Required | Default expression |
| --- | --- | --- | --- |
| children | ReactNode | no | — |
| closeLabel | string | no | 'Close' |
| defaultOpen | boolean | no | — |
| dismissible | boolean | no | true |
| footer | ReactNode | no | — |
| header | ReactNode | no | — |
| onClosed | (reason: NeuModalCloseReason) => void | no | — |
| onDismissed | () => void | no | — |
| onOpenChange | (open: boolean) => void | no | — |
| onOpened | () => void | no | — |
| open | boolean | no | — |
| showCloseButton | boolean | no | true |
| title | string | yes | — |

## NeuModalCloseReason

export type NeuModalCloseReason = 'native' | 'action' | 'backdrop';

## NeuModalProps

export interface NeuModalProps extends PresentationProps { children?: ReactNode; header?: ReactNode; footer?: ReactNode; showCloseButton?: boolean; dismissible?: boolean; onClosed?: (reason: NeuModalCloseReason) => void; }
