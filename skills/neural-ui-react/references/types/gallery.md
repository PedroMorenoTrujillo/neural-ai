# @neural-ui/react/gallery

Published declarations from `dist/gallery.d.ts`. Import via the public package path.

```ts
import { type ComponentProps } from 'react';
import { ImageViewer, type ViewerImage } from './image-viewer.js';
import { type State } from './shared.js';
export declare function Gallery({ images, renderImage, renderCaption, closeLabel, labels, contain, thumbnailsAtStart, onOpenChange, onTransform, onImageError, showThumbnails, showCounter, showItemNavigators, previewEnabled, circular, maxZoom, imageLoading, previewLabel, thumbnailLabel, ariaLabel, ...state }: State<number> & Pick<ComponentProps<typeof ImageViewer>, 'closeLabel' | 'labels' | 'onOpenChange' | 'onTransform'> & {
    renderImage?: (image: ViewerImage) => React.ReactNode;
    renderCaption?: (image: ViewerImage & {
        caption?: string;
    }) => React.ReactNode;
    images: readonly (ViewerImage & {
        caption?: string;
    })[];
    contain?: boolean;
    showThumbnails?: boolean;
    showCounter?: boolean;
    showItemNavigators?: boolean;
    previewEnabled?: boolean;
    circular?: boolean;
    maxZoom?: number;
    imageLoading?: 'lazy' | 'eager';
    previewLabel?: string;
    thumbnailLabel?: string;
    ariaLabel?: string;
    thumbnailsAtStart?: boolean;
    onImageError?: (img: ViewerImage) => void;
}): import("react").JSX.Element | null;
```
