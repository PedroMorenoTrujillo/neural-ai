# @neural-ui/react-native/popover

## NeuPopover

export declare function NeuPopover({ label, title, closeLabel, dismissLabel, disabled, open, defaultOpen, onOpenChange, children, }: NeuPopoverProps): import("react").JSX.Element;

import { NeuPopover } from "@neural-ui/react-native/popover";

| Name | Type | Required | Default expression |
| --- | --- | --- | --- |
| children | ReactNode | no | — |
| closeLabel | string | no | 'Close information' |
| defaultOpen | boolean | no | false |
| disabled | boolean | no | false |
| dismissLabel | string | no | 'Dismiss information' |
| label | string | yes | — |
| onOpenChange | (v: boolean) => void | no | — |
| open | boolean | no | — |
| title | string | no | '' |

## NeuPopoverProps

export interface NeuPopoverProps extends MenuModel { title?: string; dismissLabel?: string; children?: ReactNode; }
