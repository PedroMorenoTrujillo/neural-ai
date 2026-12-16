# ImageViewer · React 1.0.0

`import { ImageViewer } from "@neural-ui/react/image-viewer";`

## ImageViewer

- `src` (required) — `string`
- `alt` (required) — `string`
- `startIndex` — `number | undefined`
- `circular` — `boolean | undefined`
- `maxZoom` — `number | undefined`
- `showCounter` — `boolean | undefined`
- `showItemNavigators` — `boolean | undefined`
- `previewLabel` — `string | undefined`
- `closeLabel` — `string | undefined`
- `additional` — `readonly ViewerImage[] | undefined`
- `trigger` — `ReactNode`
- `triggerClassName` — `string | undefined`
- `onOpenChange` — `((open: boolean) => void) | undefined`
- `onTransform` — `((settings: ViewerSettings) => void) | undefined`
- `onIndexChange` — `((index: number) => void) | undefined`
- `labels` — `{ rotate: string; rotateLeft?: string; flipVertical?: string; download?: string; toolbar?: string; zoomIn?: string; zoomOut?: string; flip: string; reset: string; previous: string; next: string; } | undefined`
