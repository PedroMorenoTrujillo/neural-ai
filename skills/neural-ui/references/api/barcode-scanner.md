# @neural-ui/core/barcode-scanner

Verified against @neural-ui/core@2.5.2. Generated; do not edit.

Types below are package contracts, not complete application examples. Referenced Angular/internal declaration types do not authorize imports from internal entrypoints.

## NeuBarcodeResult

```typescript
export interface NeuBarcodeResult {
    readonly text: string;
    readonly format: string;
}
```

## NeuBarcodeScannerComponent

Selector: `neu-barcode-scanner`

| Input | Required | Type |
| --- | --- | --- |
| allowImage | no | `import("@angular/core").InputSignal<boolean>` |

| Output | Type |
| --- | --- |
| scanned | `import("@angular/core").OutputEmitterRef<NeuBarcodeResult>` |
| scanError | `import("@angular/core").OutputEmitterRef<string>` |

Supported imperative members:

```typescript
stop(): void;
start(): Promise<void>;
```

