# @neural-ui/core/signature-pad

Verified against @neural-ui/core@2.4.0. Generated; do not edit.

Types below are package contracts, not complete application examples. Referenced Angular/internal declaration types do not authorize imports from internal entrypoints.

## NeuSignature

```typescript
export type NeuSignature = readonly (readonly NeuSignaturePoint[])[];
```

## NeuSignaturePadComponent

Selector: `neu-signature-pad`

| Input | Required | Type |
| --- | --- | --- |
| value | no | `import("@angular/core").ModelSignal<NeuSignature>` |
| disabled | no | `import("@angular/core").InputSignal<boolean>` |
| readonly | no | `import("@angular/core").InputSignal<boolean>` |
| label | no | `import("@angular/core").InputSignal<string>` |
| undoLabel | no | `import("@angular/core").InputSignal<string>` |
| clearLabel | no | `import("@angular/core").InputSignal<string>` |

| Output | Type |
| --- | --- |
| valueChange | `import("@angular/core").ModelSignal<NeuSignature>` |
| touch | `import("@angular/core").OutputEmitterRef<void>` |

Supported imperative members:

```typescript
focus(options?: FocusOptions): void;
reset(): void;
undo(): void;
clear(): void;
toPng(): string | null;
```

## NeuSignaturePoint

```typescript
export interface NeuSignaturePoint {
    readonly x: number;
    readonly y: number;
}
```

