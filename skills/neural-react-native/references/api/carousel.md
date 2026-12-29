# @neural-ui/react-native/carousel

## NeuCarousel

export declare function NeuCarousel(props: NeuCarouselProps): import("react").JSX.Element;

import { NeuCarousel } from "@neural-ui/react-native/carousel";

| Name | Type | Required | Default expression |
| --- | --- | --- | --- |
| autoplay | boolean | no | false |
| autoplayInterval | number | no | 4000 |
| defaultIndex | number | no | — |
| defaultOpen | boolean | no | — |
| emptyLabel | string | no | 'No images' |
| index | number | no | — |
| items | readonly NeuImageItem[] | no | — |
| loop | boolean | no | false |
| nextLabel | string | no | 'Next image' |
| onIndexChange | (index: number) => void | no | — |
| onOpenChange | (open: boolean) => void | no | — |
| open | boolean | no | — |
| pauseLabel | string | no | 'Pause slideshow' |
| playLabel | string | no | 'Play slideshow' |
| preview | boolean | no | true |
| previousLabel | string | no | 'Previous image' |
| viewerLabels | NeuImageViewerLabels | no | {} |

## NeuCarouselProps

export interface NeuCarouselProps extends ImageModel { preview?: boolean; viewerLabels?: NeuImageViewerLabels; loop?: boolean; autoplay?: boolean; autoplayInterval?: number; pauseLabel?: string; playLabel?: string; previousLabel?: string; nextLabel?: string; emptyLabel?: string; }
