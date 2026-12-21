# NeuGallery · Vue UI 1.0.0

`import { NeuGallery } from "@neural-ui/vue"`

[Demo EN](https://ui.neuralui.org/vue/v1/en/components/gallery) · [Demo ES](https://ui.neuralui.org/vue/v1/es/components/gallery)

## props

- `items` — `readonly NeuImageViewerItem[] | undefined`
- `activeIndex` — `number | null | undefined`
- `initialIndex` — `number | undefined`
- `circular` — `boolean | undefined`
- `showThumbnails` — `boolean | undefined`
- `thumbnailPosition` — `"start" | "bottom" | undefined`
- `showItemNavigators` — `boolean | undefined`
- `showCounter` — `boolean | undefined`
- `previewEnabled` — `boolean | undefined`
- `objectFit` — `"cover" | "contain" | undefined`
- `imageLoading` — `"lazy" | "eager" | undefined`
- `maxZoom` — `number | undefined`
- `ariaLabel` — `string | undefined`
- `thumbnailLabel` — `string | undefined`
- `previewLabel` — `string | undefined`
- `toolbarLabel` — `string | undefined`
- `zoomOutLabel` — `string | undefined`
- `zoomInLabel` — `string | undefined`
- `rotateLeftLabel` — `string | undefined`
- `rotateRightLabel` — `string | undefined`
- `flipHorizontalLabel` — `string | undefined`
- `flipVerticalLabel` — `string | undefined`
- `resetLabel` — `string | undefined`
- `previousLabel` — `string | undefined`
- `nextLabel` — `string | undefined`
- `closeLabel` — `string | undefined`
- `downloadLabel` — `string | undefined`

## events

- `activeIndexChange` — `((args_0: number) => any) | undefined`
- `previewChange` — `((args_0: boolean) => any) | undefined`
- `zoomChange` — `((args_0: number) => any) | undefined`
- `rotationChange` — `((args_0: number) => any) | undefined`
- `flipChange` — `((args_0: { x: number; y: number; }) => any) | undefined`
- `imageError` — `((args_0: { item: NeuGalleryItem; index: number; }) => any) | undefined`

## slots

- `item` — `(((props: { $implicit: NeuGalleryItem; index: number; active: boolean; }) => any) & ((props: { $implicit: NeuGalleryItem; index: number; active: boolean; }) => any)) | undefined`
- `caption` — `((props: { $implicit: NeuGalleryItem; index: number; }) => any) | undefined`
