# @neural-ui/core/toolbar

Verified against @neural-ui/core@2.3.2. Generated; do not edit.

Types below are package contracts, not complete application examples. Referenced Angular/internal declaration types do not authorize imports from internal entrypoints.

## NeuToolbarAction

```typescript
export interface NeuToolbarAction {
    readonly id: string;
    readonly label: string;
    readonly priority?: number;
    readonly disabled?: boolean;
    readonly variant?: NeuButtonVariant;
}
```

## NeuToolbarComponent

Selector: `neu-toolbar`

| Input | Required | Type |
| --- | --- | --- |
| size | no | `import("@angular/core").InputSignal<NeuToolbarSize>` |
| shadow | no | `import("@angular/core").InputSignal<boolean>` |
| bordered | no | `import("@angular/core").InputSignal<boolean>` |
| density | no | `import("@angular/core").InputSignal<NeuDensity>` |
| wrap | no | `import("@angular/core").InputSignal<NeuToolbarWrap>` |
| tone | no | `import("@angular/core").InputSignal<NeuToolbarTone>` |
| variant | no | `import("@angular/core").InputSignal<NeuToolbarVariant>` |
| actions | no | `import("@angular/core").InputSignal<readonly NeuToolbarAction[]>` |
| moreActionsLabel | no | `import("@angular/core").InputSignal<string>` |

| Output | Type |
| --- | --- |
| actionSelected | `import("@angular/core").OutputEmitterRef<NeuToolbarAction>` |

## NeuToolbarSize

```typescript
export type NeuToolbarSize = 'sm' | 'md' | 'lg';
```

## NeuToolbarTone

```typescript
export type NeuToolbarTone = 'neutral' | 'brand' | 'success' | 'info' | 'warning' | 'danger';
```

## NeuToolbarVariant

```typescript
export type NeuToolbarVariant = 'solid' | 'soft' | 'ghost';
```

## NeuToolbarWrap

```typescript
export type NeuToolbarWrap = 'nowrap' | 'wrap';
```

