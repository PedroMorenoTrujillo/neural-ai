# @neural-ui/core/qr-code

Verified against @neural-ui/core@2.4.0. Generated; do not edit.

Types below are package contracts, not complete application examples. Referenced Angular/internal declaration types do not authorize imports from internal entrypoints.

## NeuQrCodeComponent

Selector: `neu-qr-code`

| Input | Required | Type |
| --- | --- | --- |
| value | yes | `import("@angular/core").InputSignal<string>` |
| label | no | `import("@angular/core").InputSignal<string>` |
| errorLabel | no | `import("@angular/core").InputSignal<string>` |
| size | no | `import("@angular/core").InputSignal<number>` |
| correction | no | `import("@angular/core").InputSignal<"L" \| "M" \| "Q" \| "H">` |

| Output | Type |
| --- | --- |

Supported imperative members:

```typescript
toSvg(): string | null;
```

