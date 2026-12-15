# Components and public imports

Read the [API index](api/index.md), then only the relevant entrypoint. The index identifies the verified package version. The generated declarations include exact selectors, required inputs, output types and exported domain types.

| Task | Start with |
| --- | --- |
| Actions | [button](api/button.md), [split-button](api/split-button.md) |
| Input and validation | [input](api/input.md), [select](api/select.md), [date and date-time ranges](api/date-input.md), [form fields and error summaries](api/form-field.md) |
| Data | [table](api/table.md), [tree](api/tree.md), [tree-table](api/tree-table.md), [data-view](api/data-view.md), [detail list](api/detail-list.md) |
| Navigation | [tabs](api/tabs.md), [nav](api/nav.md), [breadcrumb](api/breadcrumb.md), [menu](api/menu.md) |
| Overlays and feedback | [modal](api/modal.md), [popover](api/popover.md), [toast actions](api/toast.md), [copy text](api/code-block.md) |
| Layout | [card](api/card.md), [panel](api/panel.md), [splitter](api/splitter.md), [dashboard-grid](api/dashboard-grid.md) |
| Scheduling and images | [scheduler](api/scheduler.md), [image cropper](api/image-cropper.md) |
| Document workflows | [signature pad](api/signature-pad.md), [QR code](api/qr-code.md), [file manager](api/file-manager.md), [data importer](api/data-importer.md) |

Use the [state guide](state.md) for controlled file operations and batch paste. Check [optional dependencies](installation.md) before using QR Code or Data Importer.

Naming traps verified in the package:

- NeuButtonComponent selects a native button with the neu-button attribute. Its domain output is neuClick.
- The /modal entrypoint exports NeuDialogComponent with selector neu-dialog. Never infer the exported name or selector from the entrypoint filename.
- For a declarative dialog, bind the boolean `open` input. To create a component dynamically, inject [NeuDialogService](api/modal.md) and call `open<T, R>(component, config)`. The returned CDK `DialogRef<R>` exposes `closed`.
- Use the [date helpers](api/date-input.md) for DateInput and DateTimeRangeInput. Choose the `emptyDateValue` overload by mode. A range has two null endpoints, multiple selection starts with an empty array, and single values start at null. Validate external strings with `isCivilDate`, `isLocalTime` or `isLocalDateTime` before using them.
- [PhoneInput](api/phone-input.md) exports `createNeuPhoneInputValue`. A blank input returns null. An incomplete number retains its raw value with a null E.164 field.
- Use [captureNeuTableView and restoreNeuTableView](api/table.md) to save and validate table state against the current columns. Check the restored result for null.
- Consult [shared option types](api/option-api.md) for identity, value accessors, lazy requests and template contexts. Use the public names exported by the relevant entrypoint.
- For utility directives, use the public binding aliases in [drag and drop](api/drag-drop.md), [focus trap](api/focus-trap.md), [scroll animation](api/animate-on-scroll.md), [key filter](api/key-filter.md) and [ripple](api/ripple.md). Keep a keyboard exit available when trapping focus.
- The Angular FormField directive belongs to @angular/forms/signals. Neural's NeuFormFieldComponent is a layout shell and label/hint/error association API.
- Select mode determines whether value is scalar/null or an immutable array. Give mode an explicit literal when Angular must infer a narrow event type.
- A table's selectionChange event carries next plus source and key deltas. Its queryChange event carries the query itself. Read each payload independently.

The root entrypoint intentionally does not re-export the whole component catalog. Entry points marked internal by the source policy are excluded even if package.json physically lists them. Generated declarations can reference private dependency types; that is not authorization to import those types from implementation files. Use only an exported type from an admitted public entrypoint.

The API catalog is a structural inventory. Runtime behavior, accessibility and state ownership still need the relevant reference and an integration check. It is not a certification of every component.

Source: [official v2 catalog](https://ui.neuralui.org/v2/en/components).
