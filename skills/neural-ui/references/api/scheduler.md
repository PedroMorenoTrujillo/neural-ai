# @neural-ui/core/scheduler

Verified against @neural-ui/core@2.3.2. Generated; do not edit.

Types below are package contracts, not complete application examples. Referenced Angular/internal declaration types do not authorize imports from internal entrypoints.

## NeuSchedulerComponent

Selector: `neu-scheduler`

| Input | Required | Type |
| --- | --- | --- |
| date | yes | `import("@angular/core").InputSignal<string>` |
| timeZone | no | `import("@angular/core").InputSignal<string>` |
| view | no | `import("@angular/core").InputSignal<NeuSchedulerView>` |
| events | no | `import("@angular/core").InputSignal<readonly NeuSchedulerEvent[]>` |
| series | no | `import("@angular/core").InputSignal<readonly NeuSchedulerSeries[]>` |
| readonly | no | `import("@angular/core").InputSignal<boolean>` |

| Output | Type |
| --- | --- |
| dateChange | `import("@angular/core").OutputEmitterRef<string>` |
| viewChange | `import("@angular/core").OutputEmitterRef<NeuSchedulerView>` |
| eventChange | `import("@angular/core").OutputEmitterRef<NeuSchedulerEventProposal>` |
| seriesChange | `import("@angular/core").OutputEmitterRef<NeuSchedulerSeriesProposal>` |

## NeuSchedulerEvent

```typescript
export interface NeuSchedulerEvent {
    readonly id: string;
    readonly title: string;
    readonly start: number;
    readonly end: number;
}
```

## NeuSchedulerEventProposal

```typescript
export type NeuSchedulerEventProposal = {
    readonly kind: 'create';
    readonly event: Omit<NeuSchedulerEvent, 'id'>;
} | {
    readonly kind: 'update';
    readonly id: string;
    readonly event: Omit<NeuSchedulerEvent, 'id'>;
};
```

## NeuSchedulerItemContext

```typescript
export interface NeuSchedulerItemContext {
    readonly event: NeuSchedulerEvent;
    readonly date: string;
    readonly timeLabel: string;
    readonly seriesId: string | null;
    readonly occurrenceDate: string | null;
    readonly edit: ((event: Event) => void) | null;
}
```

## NeuSchedulerItemDirective

Selector: `ng-template[neuSchedulerItem]`

| Input | Required | Type |
| --- | --- | --- |

| Output | Type |
| --- | --- |

## NeuSchedulerOccurrenceOverride

```typescript
interface NeuSchedulerOccurrenceOverride {
    readonly date: string;
    readonly event: Omit<NeuSchedulerEvent, "id">;
}
```

## NeuSchedulerSeries

```typescript
interface NeuSchedulerSeries {
    readonly id: string;
    readonly title: string;
    readonly timeZone: string;
    readonly start: string;
    readonly durationMinutes: number;
    readonly intervalWeeks?: number;
    readonly until?: string;
    readonly exceptions?: readonly string[];
    readonly overrides?: readonly NeuSchedulerOccurrenceOverride[];
}
```

## NeuSchedulerSeriesProposal

```typescript
type NeuSchedulerSeriesProposal = {
    readonly kind: 'update-occurrence';
    readonly seriesId: string;
    readonly date: string;
    readonly event: Omit<NeuSchedulerEvent, 'id'>;
} | {
    readonly kind: 'skip-occurrence';
    readonly seriesId: string;
    readonly date: string;
} | {
    readonly kind: 'update-series';
    readonly seriesId: string;
    readonly changes: Pick<NeuSchedulerSeries, 'title' | 'start' | 'durationMinutes'>;
};
```

## NeuSchedulerView

```typescript
export type NeuSchedulerView = 'day' | 'week';
```

