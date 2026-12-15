# @neural-ui/native/command-palette

Verified against @neural-ui/native@0.1.0-beta.24. Generated; do not edit.

Types below are package contracts, not complete application examples. Referenced Angular/internal declaration types do not authorize imports from internal entrypoints.

## NeuCommand

```typescript
export interface NeuCommand {
    readonly id: string;
    readonly label: string;
    readonly detail?: string;
    readonly keywords?: readonly string[];
    readonly disabled?: boolean;
}
```

## NeuCommandPaletteComponent

Selector: `neu-command-palette`

| Input | Required | Type |
| --- | --- | --- |
| commands | yes | `import("@angular/core").InputSignal<readonly NeuCommand[]>` |
| query | no | `import("@angular/core").ModelSignal<string>` |
| searchLabel | no | `import("@angular/core").InputSignal<string>` |
| placeholder | no | `import("@angular/core").InputSignal<string>` |
| emptyLabel | no | `import("@angular/core").InputSignal<string>` |

| Output | Type |
| --- | --- |
| queryChange | `import("@angular/core").ModelSignal<string>` |
| commandAction | `import("@angular/core").OutputEmitterRef<NeuCommand>` |
