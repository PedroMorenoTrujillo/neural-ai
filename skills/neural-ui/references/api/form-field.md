# @neural-ui/core/form-field

Verified against @neural-ui/core@2.3.3. Generated; do not edit.

Types below are package contracts, not complete application examples. Referenced Angular/internal declaration types do not authorize imports from internal entrypoints.

## NeuFormErrorSummaryComponent

Selector: `neu-form-error-summary`

| Input | Required | Type |
| --- | --- | --- |
| errors | no | `import("@angular/core").InputSignal<readonly NeuFormSummaryError[]>` |
| title | no | `import("@angular/core").InputSignal<string>` |

| Output | Type |
| --- | --- |

Supported imperative members:

```typescript
focus(): void;
```

## NeuFormFieldComponent

Selector: `neu-form-field`

| Input | Required | Type |
| --- | --- | --- |
| label | no | `import("@angular/core").InputSignal<string>` |
| hint | no | `import("@angular/core").InputSignal<string>` |
| error | no | `import("@angular/core").InputSignal<string>` |
| prefix | no | `import("@angular/core").InputSignal<string>` |
| suffix | no | `import("@angular/core").InputSignal<string>` |
| forId | no | `import("@angular/core").InputSignal<string>` |
| id | no | `import("@angular/core").InputSignal<string>` |
| size | no | `import("@angular/core").InputSignal<NeuFormFieldSize>` |

| Output | Type |
| --- | --- |

Supported imperative members:

```typescript
mergeDescribedBy(...ids: Array<string | null | undefined>): string;
```

## NeuFormFieldSize

```typescript
export type NeuFormFieldSize = 'sm' | 'md' | 'lg';
```

## NeuFormSummaryError

```typescript
export interface NeuFormSummaryError {
    readonly controlId: string;
    readonly message: string;
    readonly reveal?: () => void | Promise<void>;
}
```

## NeuInputGroupComponent

Selector: `neu-input-group`

| Input | Required | Type |
| --- | --- | --- |
| size | no | `import("@angular/core").InputSignal<NeuFormFieldSize>` |
| attached | no | `import("@angular/core").InputSignal<boolean>` |

| Output | Type |
| --- | --- |

