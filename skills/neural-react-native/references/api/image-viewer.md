# @neural-ui/react-native/image-viewer

## NeuImageItem

export interface NeuImageItem { readonly id: string; readonly uri: string; readonly label: string; }

## NeuImageViewer

export declare function NeuImageViewer(props: NeuImageViewerProps): import("react").JSX.Element;

import { NeuImageViewer } from "@neural-ui/react-native/image-viewer";

| Name | Type | Required | Default expression |
| --- | --- | --- | --- |
| closeLabel | string | no | 'Close viewer' |
| defaultIndex | number | no | — |
| defaultOpen | boolean | no | — |
| errorLabel | string | no | 'Image could not be loaded' |
| index | number | no | — |
| items | readonly NeuImageItem[] | no | — |
| label | string | no | 'Image viewer' |
| nextLabel | string | no | 'Next image' |
| onClosed | () => void | no | — |
| onDismissed | () => void | no | — |
| onIndexChange | (index: number) => void | no | — |
| onOpenChange | (open: boolean) => void | no | — |
| onOpened | () => void | no | — |
| open | boolean | no | — |
| previousLabel | string | no | 'Previous image' |
| zoomLabel | string | no | 'Zoom in' |
| zoomOutLabel | string | no | 'Zoom out' |

## NeuImageViewerLabels

export interface NeuImageViewerLabels { readonly label?: string; readonly closeLabel?: string; readonly previousLabel?: string; readonly nextLabel?: string; readonly zoomLabel?: string; readonly zoomOutLabel?: string; readonly errorLabel?: string; }

## NeuImageViewerProps

export interface NeuImageViewerProps extends NeuImageViewerLabels, ImageModel { onClosed?: () => void; onOpened?: () => void; onDismissed?: () => void; }
