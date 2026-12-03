# @neural-ui/core/code-block

Verified against @neural-ui/core@2.3.2. Generated; do not edit.

Types below are package contracts, not complete application examples. Referenced Angular/internal declaration types do not authorize imports from internal entrypoints.

## NeuCodeBlockComponent

Selector: `neu-code-block`

| Input | Required | Type |
| --- | --- | --- |
| code | no | `import("@angular/core").InputSignal<string>` |
| density | no | `import("@angular/core").InputSignal<NeuDensity>` |
| wrap | no | `import("@angular/core").InputSignal<boolean>` |
| lang | no | `import("@angular/core").InputSignal<string>` |
| language | no | `import("@angular/core").InputSignal<string>` |
| copyLabel | no | `import("@angular/core").InputSignal<string \| undefined>` |
| copiedLabel | no | `import("@angular/core").InputSignal<string \| undefined>` |
| copyAriaLabel | no | `import("@angular/core").InputSignal<string \| undefined>` |
| copiedAriaLabel | no | `import("@angular/core").InputSignal<string \| undefined>` |

| Output | Type |
| --- | --- |

## NeuCopyTextDirective

Selector: `button[neuCopyText]`

| Input | Required | Type |
| --- | --- | --- |
| neuCopyText | yes | `import("@angular/core").InputSignal<string>` |

| Output | Type |
| --- | --- |
| neuCopyTextResult | `import("@angular/core").OutputEmitterRef<NeuCopyTextResult>` |

## NeuCopyTextResult

```typescript
export type NeuCopyTextResult = 'copied' | 'failed';
```

