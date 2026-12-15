# @neural-ui/native/breadcrumb

Verified against @neural-ui/native@0.1.0-beta.24. Generated; do not edit.

Types below are package contracts, not complete application examples. Referenced Angular/internal declaration types do not authorize imports from internal entrypoints.

## NeuBreadcrumbComponent

Selector: `neu-breadcrumb`

| Input | Required | Type |
| --- | --- | --- |
| items | yes | `import("@angular/core").InputSignal<readonly NeuBreadcrumbItem[]>` |
| separator | no | `import("@angular/core").InputSignal<string>` |
| expandLabel | no | `import("@angular/core").InputSignal<string>` |
| collapseLabel | no | `import("@angular/core").InputSignal<string>` |

| Output | Type |
| --- | --- |
| selected | `import("@angular/core").OutputEmitterRef<NeuBreadcrumbItem>` |

## NeuBreadcrumbItem

```typescript
export interface NeuBreadcrumbItem {
    readonly id: string;
    readonly label: string;
    readonly disabled?: boolean;
}
```
