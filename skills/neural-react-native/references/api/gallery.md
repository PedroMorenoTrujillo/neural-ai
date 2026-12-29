# @neural-ui/react-native/gallery

## NeuGallery

export declare function NeuGallery(props: NeuGalleryProps): import("react").JSX.Element;

import { NeuGallery } from "@neural-ui/react-native/gallery";

| Name | Type | Required | Default expression |
| --- | --- | --- | --- |
| aspectRatio | number | no | 1 |
| borderRadius | number | no | 12 |
| captionTemplate | Template | no | — |
| children | Template | no | — |
| columns | number | no | 2 |
| defaultIndex | number | no | — |
| defaultOpen | boolean | no | — |
| emptyLabel | string | no | 'No images' |
| gap | number | no | 10 |
| index | number | no | — |
| itemTemplate | Template | no | children |
| items | readonly NeuImageItem[] | no | — |
| label | string | no | 'Gallery' |
| layout | NeuGalleryLayout | no | 'grid' |
| onIndexChange | (index: number) => void | no | — |
| onOpenChange | (open: boolean) => void | no | — |
| open | boolean | no | — |
| showCaptions | boolean | no | true |
| viewerLabels | NeuGalleryViewerLabels | no | {} |

## NeuGalleryItemContext

export interface NeuGalleryItemContext { readonly item: NeuImageItem; readonly index: number; readonly aspectRatio: number; readonly borderRadius: number; }

## NeuGalleryLayout

export type NeuGalleryLayout = 'grid' | 'mosaic';

## NeuGalleryProps

export interface NeuGalleryProps extends ImageModel { label?: string; viewerLabels?: NeuGalleryViewerLabels; emptyLabel?: string; layout?: NeuGalleryLayout; columns?: number; gap?: number; aspectRatio?: number; borderRadius?: number; showCaptions?: boolean; children?: Template; itemTemplate?: Template; captionTemplate?: Template; }

## NeuGalleryViewerLabels

export type NeuGalleryViewerLabels = NeuImageViewerLabels;
