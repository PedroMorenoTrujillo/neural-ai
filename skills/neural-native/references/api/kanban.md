# @neural-ui/native/kanban

Verified against @neural-ui/native@0.1.0-beta.23. Generated; do not edit.

Types below are package contracts, not complete application examples. Referenced Angular/internal declaration types do not authorize imports from internal entrypoints.

## NeuKanbanCard

```typescript
export interface NeuKanbanCard {
    readonly id: string;
    readonly column: string;
    readonly title: string;
    readonly description?: string;
    readonly tag?: string;
    readonly disabled?: boolean;
}
```

## NeuKanbanColumn

```typescript
export interface NeuKanbanColumn {
    readonly id: string;
    readonly label: string;
    readonly limit?: number;
}
```

## NeuKanbanComponent

Selector: `neu-kanban`

| Input | Required | Type |
| --- | --- | --- |
| columns | yes | `import("@angular/core").InputSignal<readonly NeuKanbanColumn[]>` |
| cards | yes | `import("@angular/core").ModelSignal<readonly NeuKanbanCard[]>` |
| current | no | `import("@angular/core").ModelSignal<string>` |
| readonly | no | `import("@angular/core").InputSignal<boolean>` |
| moveLabel | no | `import("@angular/core").InputSignal<string>` |
| emptyLabel | no | `import("@angular/core").InputSignal<string>` |
| fullLabel | no | `import("@angular/core").InputSignal<string>` |

| Output | Type |
| --- | --- |
| cardsChange | `import("@angular/core").ModelSignal<readonly NeuKanbanCard[]>` |
| currentChange | `import("@angular/core").ModelSignal<string>` |
| cardMove | `import("@angular/core").OutputEmitterRef<NeuKanbanMove>` |

## NeuKanbanMove

```typescript
export interface NeuKanbanMove {
    readonly id: string;
    readonly from: string;
    readonly to: string;
}
```
