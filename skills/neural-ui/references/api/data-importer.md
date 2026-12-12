# @neural-ui/core/data-importer

Verified against @neural-ui/core@2.5.0. Generated; do not edit.

Types below are package contracts, not complete application examples. Referenced Angular/internal declaration types do not authorize imports from internal entrypoints.

## NeuDataImporterComponent

Selector: `neu-data-importer`

| Input | Required | Type |
| --- | --- | --- |
| columns | yes | `import("@angular/core").InputSignal<readonly NeuImportColumn[]>` |
| label | no | `import("@angular/core").InputSignal<string>` |
| confirmLabel | no | `import("@angular/core").InputSignal<string>` |
| disabled | no | `import("@angular/core").InputSignal<boolean>` |
| editable | no | `import("@angular/core").InputSignal<boolean>` |

| Output | Type |
| --- | --- |
| imported | `import("@angular/core").OutputEmitterRef<readonly Readonly<Record<string, string>>[]>` |

## NeuImportColumn

```typescript
export interface NeuImportColumn {
    readonly key: string;
    readonly label: string;
    readonly required?: boolean;
    readonly validate?: (value: string) => string | null;
}
```

## RecordRow

```typescript
type RecordRow = Readonly<Record<string, string>>;
```

