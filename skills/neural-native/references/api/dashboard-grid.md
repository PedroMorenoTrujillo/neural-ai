# @neural-ui/native/dashboard-grid

Verified against @neural-ui/native@0.1.0-beta.23. Generated; do not edit.

Types below are package contracts, not complete application examples. Referenced Angular/internal declaration types do not authorize imports from internal entrypoints.

## NeuDashboardGridComponent

Selector: `neu-dashboard-grid`

| Input | Required | Type |
| --- | --- | --- |
| order | no | `import("@angular/core").ModelSignal<readonly string[]>` |
| columns | no | `import("@angular/core").InputSignal<number>` |
| minTileWidth | no | `import("@angular/core").InputSignal<number>` |
| framed | no | `import("@angular/core").InputSignal<boolean>` |
| editing | no | `import("@angular/core").InputSignal<boolean>` |
| earlierLabel | no | `import("@angular/core").InputSignal<string>` |
| laterLabel | no | `import("@angular/core").InputSignal<string>` |

| Output | Type |
| --- | --- |
| orderChange | `import("@angular/core").ModelSignal<readonly string[]>` |

## NeuDashboardTileDirective

Selector: `ng-template[neuDashboardTile]`

| Input | Required | Type |
| --- | --- | --- |
| neuDashboardTile | yes | `import("@angular/core").InputSignal<string>` |
| label | yes | `import("@angular/core").InputSignal<string>` |
| span | no | `import("@angular/core").InputSignal<number>` |

| Output | Type |
| --- | --- |
