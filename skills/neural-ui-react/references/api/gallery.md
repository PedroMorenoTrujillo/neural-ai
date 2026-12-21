# Gallery · React 1.0.3

`import { Gallery } from "@neural-ui/react/gallery";`

## Gallery

- `value` — `number | undefined`
- `defaultValue` — `number | undefined`
- `onValueChange` — `((value: number) => void) | undefined`
- `onOpenChange` — `((open: boolean) => void) | undefined`
- `closeLabel` — `string | undefined`
- `labels` — `{ rotate: string; rotateLeft?: string; flipVertical?: string; download?: string; toolbar?: string; zoomIn?: string; zoomOut?: string; flip: string; reset: string; previous: string; next: string; } | undefined`
- `onTransform` — `((settings: import("./image-viewer.js").ViewerSettings) => void) | undefined`
- `renderImage` — `((image: ViewerImage) => React.ReactNode) | undefined`
- `renderCaption` — `((image: ViewerImage & { caption?: string; }) => React.ReactNode) | undefined`
- `images` (required) — `readonly (ViewerImage & { caption?: string; })[]`
- `contain` — `boolean | undefined`
- `showThumbnails` — `boolean | undefined`
- `showCounter` — `boolean | undefined`
- `showItemNavigators` — `boolean | undefined`
- `previewEnabled` — `boolean | undefined`
- `circular` — `boolean | undefined`
- `maxZoom` — `number | undefined`
- `imageLoading` — `"lazy" | "eager" | undefined`
- `previewLabel` — `string | undefined`
- `thumbnailLabel` — `string | undefined`
- `ariaLabel` — `string | undefined`
- `thumbnailsAtStart` — `boolean | undefined`
- `onImageError` — `((img: ViewerImage) => void) | undefined`
