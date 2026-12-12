# @neural-ui/core/saved-views

Verified against @neural-ui/core@2.5.0. Generated; do not edit.

Types below are package contracts, not complete application examples. Referenced Angular/internal declaration types do not authorize imports from internal entrypoints.

## NeuSavedView

```typescript
export interface NeuSavedView<T> {
    readonly name: string;
    readonly value: T;
}
```

## NeuSavedViewsComponent

Selector: `neu-saved-views`

| Input | Required | Type |
| --- | --- | --- |
| value | yes | `import("@angular/core").InputSignal<T>` |
| views | no | `import("@angular/core").ModelSignal<readonly NeuSavedView<T>[]>` |
| label | no | `import("@angular/core").InputSignal<string>` |
| disabled | no | `import("@angular/core").InputSignal<boolean>` |
| shareable | no | `import("@angular/core").InputSignal<boolean>` |

| Output | Type |
| --- | --- |
| viewsChange | `import("@angular/core").ModelSignal<readonly NeuSavedView<T>[]>` |
| applied | `import("@angular/core").OutputEmitterRef<NeuSavedView<T>>` |
| shared | `import("@angular/core").OutputEmitterRef<NeuSavedView<T>>` |

