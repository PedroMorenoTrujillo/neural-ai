# @neural-ui/native/table

Verified against @neural-ui/native@0.1.0-beta.23. Generated; do not edit.

Types below are package contracts, not complete application examples. Referenced Angular/internal declaration types do not authorize imports from internal entrypoints.

## NeuTableColumn

```typescript
export interface NeuTableColumn<Row> {
    readonly key: string;
    readonly label: string;
    readonly value: (row: Row) => string | number;
    readonly format?: (row: Row) => string;
    readonly align?: "start" | "end";
    readonly sortable?: boolean;
}
```

## NeuTableComponent

Selector: `neu-table`

| Input | Required | Type |
| --- | --- | --- |
| rows | yes | `import("@angular/core").InputSignal<readonly Row[]>` |
| columns | yes | `import("@angular/core").InputSignal<readonly NeuTableColumn<Row>[]>` |
| query | no | `import("@angular/core").InputSignal<string>` |
| selection | no | `import("@angular/core").ModelSignal<string>` |
| sort | no | `import("@angular/core").ModelSignal<NeuTableSort \| null>` |
| emptyLabel | no | `import("@angular/core").InputSignal<string>` |
| ascendingLabel | no | `import("@angular/core").InputSignal<string>` |
| descendingLabel | no | `import("@angular/core").InputSignal<string>` |

| Output | Type |
| --- | --- |
| selectionChange | `import("@angular/core").ModelSignal<string>` |
| sortChange | `import("@angular/core").ModelSignal<NeuTableSort \| null>` |
| selected | `import("@angular/core").OutputEmitterRef<Row>` |

## NeuTableSort

```typescript
export interface NeuTableSort {
    readonly key: string;
    readonly direction: "asc" | "desc";
}
```
