# @neural-ui/react/image-cropper

Published declarations from `dist/image-cropper.d.ts`. Import via the public package path.

```ts
type CropperProps = {
    src: string;
    alt: string;
    aspectRatio?: number;
    zoomLabel?: string;
    cropLabel?: string;
    locale?: 'es' | 'en';
    onCrop: (png: string) => void;
};
export declare function ImageCropper(props: CropperProps): import("react").JSX.Element;
export {};
```
