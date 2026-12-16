# @neural-ui/react/barcode-scanner

Published declarations from `dist/barcode-scanner.d.ts`. Import via the public package path.

```ts
export type BarcodeScannerProps = {
    label: string;
    description?: string;
    error?: string;
    cameraError?: string;
    openLabel?: string;
    stopLabel?: string;
    imageLabel?: string;
    allowImage?: boolean;
    onScan: (value: string) => void;
};
export declare function BarcodeScanner({ label, description, error, cameraError, openLabel, stopLabel, imageLabel, allowImage, onScan, }: BarcodeScannerProps): import("react").JSX.Element;
```
