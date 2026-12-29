# @neural-ui/react-native/bottom-sheet

## NeuBottomSheet

export declare function NeuBottomSheet(props: NeuBottomSheetProps): import("react").JSX.Element;

import { NeuBottomSheet } from "@neural-ui/react-native/bottom-sheet";

| Name | Type | Required | Default expression |
| --- | --- | --- | --- |
| children | ReactNode | no | — |
| closeLabel | string | no | 'Close' |
| defaultOpen | boolean | no | — |
| dismissible | boolean | no | true |
| height | NeuBottomSheetHeight | no | 'auto' |
| onClosed | () => void | no | — |
| onDismissed | () => void | no | — |
| onOpenChange | (open: boolean) => void | no | — |
| onOpened | () => void | no | — |
| open | boolean | no | — |
| title | string | yes | — |

## NeuBottomSheetHeight

export type NeuBottomSheetHeight = 'auto' | 'sm' | 'md' | 'lg' | 'full';

## NeuBottomSheetProps

export interface NeuBottomSheetProps extends PresentationProps { height?: NeuBottomSheetHeight; children?: ReactNode; dismissible?: boolean; onClosed?: () => void; }
