# @neural-ui/react/pdf-viewer

Published declarations from `dist/pdf-viewer.d.ts`. Import via the public package path.

```ts
export type PdfViewerProps = {
    title: string;
    filename?: string;
    locale?: 'es' | 'en';
    onPageChange?: (page: number) => void;
    onLoadError?: (error: Error) => void;
} & ({
    src: string;
    height?: number;
    source?: never;
    workerSrc?: never;
} | {
    source: Blob | Uint8Array;
    workerSrc: string;
    src?: never;
});
export declare function PdfViewer(props: PdfViewerProps): import("react").JSX.Element;
```
