# @neural-ui/react-native/confirm-dialog

## NeuConfirmDialog

export declare function NeuConfirmDialog(props: NeuConfirmDialogProps): import("react").JSX.Element;

import { NeuConfirmDialog } from "@neural-ui/react-native/confirm-dialog";

| Name | Type | Required | Default expression |
| --- | --- | --- | --- |
| busy | boolean | no | false |
| cancelLabel | string | no | 'Cancel' |
| closeLabel | string | no | 'Close' |
| closeOnConfirm | boolean | no | true |
| confirmLabel | string | no | 'Confirm' |
| defaultOpen | boolean | no | — |
| intent | 'default' \| 'danger' | no | 'default' |
| message | string | yes | — |
| onCancelled | () => void | no | — |
| onConfirmed | () => void | no | — |
| onDismissed | () => void | no | — |
| onOpenChange | (open: boolean) => void | no | — |
| onOpened | () => void | no | — |
| open | boolean | no | — |
| showCloseButton | boolean | no | true |
| title | string | yes | — |

## NeuConfirmDialogProps

export interface NeuConfirmDialogProps extends PresentationProps { message: string; confirmLabel?: string; cancelLabel?: string; intent?: 'default' | 'danger'; busy?: boolean; showCloseButton?: boolean; closeOnConfirm?: boolean; onConfirmed?: () => void; onCancelled?: () => void; }
