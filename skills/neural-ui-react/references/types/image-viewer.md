# @neural-ui/react/image-viewer

Published declarations from `dist/image-viewer.d.ts`. Import via the public package path.

```ts
import { type ReactNode } from 'react';
export type ViewerImage = {
    src: string;
    alt: string;
};
export type ViewerSettings = {
    zoom: number;
    degrees: number;
    flipped: boolean;
    flippedY?: boolean;
};
export declare function ImageViewer({ src, alt, closeLabel, additional, trigger, triggerClassName, onOpenChange, onTransform, labels, onIndexChange, startIndex, circular, maxZoom, showCounter, showItemNavigators, previewLabel, }: ViewerImage & {
    startIndex?: number;
    circular?: boolean;
    maxZoom?: number;
    showCounter?: boolean;
    showItemNavigators?: boolean;
    previewLabel?: string;
    closeLabel?: string;
    additional?: readonly ViewerImage[];
    trigger?: ReactNode;
    triggerClassName?: string;
    onOpenChange?: (open: boolean) => void;
    onTransform?: (settings: ViewerSettings) => void;
    onIndexChange?: (index: number) => void;
    labels?: {
        rotate: string;
        rotateLeft?: string;
        flipVertical?: string;
        download?: string;
        toolbar?: string;
        zoomIn?: string;
        zoomOut?: string;
        flip: string;
        reset: string;
        previous: string;
        next: string;
    };
}): import("react").JSX.Element;
```
