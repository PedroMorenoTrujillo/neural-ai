# @neural-ui/native/detail-list

Verified against @neural-ui/native@0.1.0-beta.23. Generated; do not edit.

Types below are package contracts, not complete application examples. Referenced Angular/internal declaration types do not authorize imports from internal entrypoints.

## NeuDetailItem

```typescript
export interface NeuDetailItem {
    readonly id: string;
    readonly label: string;
    readonly value: string;
    readonly action?: string;
}
```

## NeuDetailListComponent

Selector: `neu-detail-list`

| Input | Required | Type |
| --- | --- | --- |
| items | yes | `import("@angular/core").InputSignal<readonly NeuDetailItem[]>` |
| columns | no | `import("@angular/core").InputSignal<number>` |
| emptyValue | no | `import("@angular/core").InputSignal<string>` |

| Output | Type |
| --- | --- |
| action | `import("@angular/core").OutputEmitterRef<NeuDetailItem>` |
