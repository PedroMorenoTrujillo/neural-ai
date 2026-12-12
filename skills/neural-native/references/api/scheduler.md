# @neural-ui/native/scheduler

Verified against @neural-ui/native@0.1.0-beta.23. Generated; do not edit.

Types below are package contracts, not complete application examples. Referenced Angular/internal declaration types do not authorize imports from internal entrypoints.

## NeuSchedulerComponent

Selector: `neu-scheduler`

| Input | Required | Type |
| --- | --- | --- |
| date | no | `import("@angular/core").ModelSignal<string>` |
| events | yes | `import("@angular/core").InputSignal<readonly NeuSchedulerEvent[]>` |
| locale | no | `import("@angular/core").InputSignal<string>` |
| firstDay | no | `import("@angular/core").InputSignal<0 \| 1>` |
| view | no | `import("@angular/core").InputSignal<"auto" \| "day" \| "week">` |
| selection | no | `import("@angular/core").ModelSignal<string>` |
| previousLabel | no | `import("@angular/core").InputSignal<string>` |
| nextLabel | no | `import("@angular/core").InputSignal<string>` |
| emptyLabel | no | `import("@angular/core").InputSignal<string>` |

| Output | Type |
| --- | --- |
| dateChange | `import("@angular/core").ModelSignal<string>` |
| selectionChange | `import("@angular/core").ModelSignal<string>` |
| selected | `import("@angular/core").OutputEmitterRef<NeuSchedulerEvent>` |

## NeuSchedulerEvent

```typescript
export interface NeuSchedulerEvent {
    readonly id: string;
    readonly title: string;
    readonly date: string;
    readonly start: string;
    readonly end: string;
    readonly detail?: string;
}
```
