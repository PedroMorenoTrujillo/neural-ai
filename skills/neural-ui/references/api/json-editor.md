# @neural-ui/core/json-editor

Verified against @neural-ui/core@2.5.1. Generated; do not edit.

Types below are package contracts, not complete application examples. Referenced Angular/internal declaration types do not authorize imports from internal entrypoints.

## NeuJsonEditorComponent

Selector: `neu-json-editor`

| Input | Required | Type |
| --- | --- | --- |
| value | no | `import("@angular/core").ModelSignal<string>` |
| label | no | `import("@angular/core").InputSignal<string>` |
| rows | no | `import("@angular/core").InputSignal<number>` |
| readonly | no | `import("@angular/core").InputSignal<boolean>` |
| validate | no | `import("@angular/core").InputSignal<((data: unknown) => string \| null) \| undefined>` |

| Output | Type |
| --- | --- |
| valueChange | `import("@angular/core").ModelSignal<string>` |
| committed | `import("@angular/core").OutputEmitterRef<unknown>` |

