# @neural-ui/core/image-cropper

Verified against @neural-ui/core@2.3.5. Generated; do not edit.

Types below are package contracts, not complete application examples. Referenced Angular/internal declaration types do not authorize imports from internal entrypoints.

## cropAspectRatio

```typescript
declare function cropAspectRatio(ratio: number): number;
```

## CropError

```typescript
type CropError = 'unsupported' | 'tooLarge' | 'loadFailed' | 'exportFailed';
```

## cropPosition

```typescript
declare function cropPosition(position: number): number;
```

## CropPosition

```typescript
interface CropPosition {
    readonly horizontal: number;
    readonly vertical: number;
}
```

## cropRect

```typescript
declare function cropRect(image: ImageSize, ratio: number, zoomPercent: number, horizontal: number, vertical: number): CropRect;
```

## CropRect

```typescript
interface CropRect extends ImageSize {
    readonly x: number;
    readonly y: number;
}
```

## exportSize

```typescript
declare function exportSize(rect: CropRect): ImageSize;
```

## ImageSize

```typescript
interface ImageSize {
    readonly width: number;
    readonly height: number;
}
```

## ImageSource

```typescript
interface ImageSource {
    readonly file: File;
    readonly url: string;
}
```

## LoadedImage

```typescript
interface LoadedImage {
    readonly source: ImageSource;
    readonly element: HTMLImageElement;
    readonly size: ImageSize;
}
```

## NeuImageCropperComponent

Selector: `neu-image-cropper`

| Input | Required | Type |
| --- | --- | --- |
| file | no | `import("@angular/core").InputSignal<File \| null>` |
| aspectRatio | no | `import("@angular/core").InputSignal<number>` |
| locale | no | `import("@angular/core").InputSignal<string \| undefined>` |

| Output | Type |
| --- | --- |
| cropped | `import("@angular/core").OutputEmitterRef<Blob>` |
| cancelRequested | `import("@angular/core").OutputEmitterRef<void>` |

