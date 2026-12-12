# @neural-ui/core/file-manager

Verified against @neural-ui/core@2.4.0. Generated; do not edit.

Types below are package contracts, not complete application examples. Referenced Angular/internal declaration types do not authorize imports from internal entrypoints.

## NeuFileEntry

```typescript
export interface NeuFileEntry {
    readonly id: string;
    readonly parentId: string | null;
    readonly name: string;
    readonly kind: "file" | "folder";
    readonly readonly?: boolean;
}
```

## NeuFileManagerComponent

Selector: `neu-file-manager`

| Input | Required | Type |
| --- | --- | --- |
| entries | yes | `import("@angular/core").InputSignal<readonly NeuFileEntry[]>` |
| folderId | no | `import("@angular/core").ModelSignal<string \| null>` |
| readonly | no | `import("@angular/core").InputSignal<boolean>` |
| rootLabel | no | `import("@angular/core").InputSignal<string>` |

| Output | Type |
| --- | --- |
| folderIdChange | `import("@angular/core").ModelSignal<string \| null>` |
| request | `import("@angular/core").OutputEmitterRef<NeuFileRequest>` |

## NeuFileRequest

```typescript
export type NeuFileRequest = {
    kind: 'open' | 'remove';
    entry: NeuFileEntry;
} | {
    kind: 'rename';
    entry: NeuFileEntry;
    name: string;
} | {
    kind: 'create';
    parentId: string | null;
    name: string;
} | {
    kind: 'upload';
    parentId: string | null;
    files: readonly File[];
};
```

