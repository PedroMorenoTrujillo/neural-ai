# @neural-ui/native/pagination

Verified against @neural-ui/native@0.1.0-beta.23. Generated; do not edit.

Types below are package contracts, not complete application examples. Referenced Angular/internal declaration types do not authorize imports from internal entrypoints.

## NeuPaginationComponent

Selector: `neu-pagination`

| Input | Required | Type |
| --- | --- | --- |
| total | yes | `import("@angular/core").InputSignal<number>` |
| pageSize | no | `import("@angular/core").InputSignal<number>` |
| page | no | `import("@angular/core").ModelSignal<number>` |
| maxVisible | no | `import("@angular/core").InputSignal<number>` |
| emptyLabel | no | `import("@angular/core").InputSignal<string>` |
| pageLabel | no | `import("@angular/core").InputSignal<string>` |
| previousLabel | no | `import("@angular/core").InputSignal<string>` |
| nextLabel | no | `import("@angular/core").InputSignal<string>` |

| Output | Type |
| --- | --- |
| pageChange | `import("@angular/core").ModelSignal<number>` |
