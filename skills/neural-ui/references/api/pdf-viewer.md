# @neural-ui/core/pdf-viewer

Verified against @neural-ui/core@2.5.1. Generated; do not edit.

Types below are package contracts, not complete application examples. Referenced Angular/internal declaration types do not authorize imports from internal entrypoints.

## NeuPdfViewerComponent

Selector: `neu-pdf-viewer`

| Input | Required | Type |
| --- | --- | --- |
| source | yes | `import("@angular/core").InputSignal<Blob \| Uint8Array<ArrayBufferLike>>` |
| workerSrc | yes | `import("@angular/core").InputSignal<string>` |
| filename | no | `import("@angular/core").InputSignal<string>` |

| Output | Type |
| --- | --- |
| pageChange | `import("@angular/core").OutputEmitterRef<number>` |
| loadError | `import("@angular/core").OutputEmitterRef<string>` |

