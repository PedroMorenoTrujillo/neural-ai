# Listbox · React 1.0.0

`import { Listbox } from "@neural-ui/react/listbox";`

## Listbox

- `label` (required) — `string`
- `options` (required) — `readonly Option[]`
- `autoOptionFocus` — `boolean | undefined`
- `checkmark` — `boolean | undefined`
- `focusOnHover` — `boolean | undefined`
- `highlightOnSelect` — `boolean | undefined`
- `listStyleClass` — `string | undefined`
- `metaKeySelection` — `boolean | undefined`
- `selectOnFocus` — `boolean | undefined`
- `striped` — `boolean | undefined`
- `fluid` — `boolean | undefined`
- `dataFirst` — `number | undefined`
- `totalItems` — `number | undefined`
- `virtualScrollItemSize` — `number | undefined`
- `virtualScrollViewportItems` — `number | undefined`
- `virtualScrollBuffer` — `number | undefined`
- `scrollHeight` — `string | undefined`
- `onLoadMore` — `(() => void) | undefined`
- `filterLabel` — `string | undefined`
- `filterValue` — `string | undefined`
- `onFilterChange` — `((value: string) => void) | undefined`
- `noResultsLabel` — `string | undefined`
- `onReorder` — `((source: string, target: string) => void) | undefined`
- `onActivate` — `((values: string[]) => void) | undefined`
- `onValueChange` — `((values: string[]) => void) | undefined`
- `searchable` — `boolean | undefined`
- `searchLabel` — `string | undefined`
- `toggleAll` — `boolean | undefined`
- `toggleAllLabel` — `string | undefined`
- `checkbox` — `boolean | undefined`
- `slots` — `{ option?: (option: Option, selected: boolean) => React.ReactNode; group?: (name: string) => React.ReactNode; filter?: React.ReactNode; empty?: React.ReactNode; noResults?: React.ReactNode; loader?: React.ReactNode; indicator?: (selected: boolean) => React.ReactNode; } | undefined`
- `header` — `ReactNode`
- `footer` — `ReactNode`
- `hint` — `string | undefined`
- `loading` — `boolean | undefined`
- `loadingLabel` — `string | undefined`
- `emptyLabel` — `string | undefined`
- `virtualScroll` — `boolean | undefined`
- `groupBy` — `((value: string) => string) | undefined`
- `readOnly` — `boolean | undefined`

Inherited React attributes: `form`, `slot`, `style`, `title`, `value`, `defaultValue`, `onSelect`, `size`, `ref`, `key`, `autoComplete`, `disabled`, `multiple`, `name`, `required`, `onChange`, `defaultChecked`, `suppressContentEditableWarning`, `suppressHydrationWarning`, `accessKey`, `autoCapitalize`, `autoFocus`, `className`, `contentEditable`, `contextMenu`, `dir`, `draggable`, `enterKeyHint`, `hidden`, `id`, `lang`, `nonce`, `spellCheck`, `tabIndex`, `translate`, `radioGroup`, `role`, `about`, `content`, `datatype`, `inlist`, `prefix`, `property`, `rel`, `resource`, `rev`, `typeof`, `vocab`, `autoCorrect`, `autoSave`, `color`, `itemProp`, `itemScope`, `itemType`, `itemID`, `itemRef`, `results`, `security`, `unselectable`, `popover`, `popoverTargetAction`, `popoverTarget`, `inert`, `inputMode`, `is`, `exportparts`, `part`, `aria-activedescendant`, `aria-atomic`, `aria-autocomplete`, `aria-braillelabel`, `aria-brailleroledescription`, `aria-busy`, `aria-checked`, `aria-colcount`, `aria-colindex`, `aria-colindextext`, `aria-colspan`, `aria-controls`, `aria-current`, `aria-describedby`, `aria-description`, `aria-details`, `aria-disabled`, `aria-dropeffect`, `aria-errormessage`, `aria-expanded`, `aria-flowto`, `aria-grabbed`, `aria-haspopup`, `aria-hidden`, `aria-invalid`, `aria-keyshortcuts`, `aria-label`, `aria-labelledby`, `aria-level`, `aria-live`, `aria-modal`, `aria-multiline`, `aria-multiselectable`, `aria-orientation`, `aria-owns`, `aria-placeholder`, `aria-posinset`, `aria-pressed`, `aria-readonly`, `aria-relevant`, `aria-required`, `aria-roledescription`, `aria-rowcount`, `aria-rowindex`, `aria-rowindextext`, `aria-rowspan`, `aria-selected`, `aria-setsize`, `aria-sort`, `aria-valuemax`, `aria-valuemin`, `aria-valuenow`, `aria-valuetext`, `dangerouslySetInnerHTML`, `onCopy`, `onCopyCapture`, `onCut`, `onCutCapture`, `onPaste`, `onPasteCapture`, `onCompositionEnd`, `onCompositionEndCapture`, `onCompositionStart`, `onCompositionStartCapture`, `onCompositionUpdate`, `onCompositionUpdateCapture`, `onFocusCapture`, `onBlurCapture`, `onChangeCapture`, `onBeforeInput`, `onBeforeInputCapture`, `onInput`, `onInputCapture`, `onReset`, `onResetCapture`, `onSubmit`, `onSubmitCapture`, `onInvalid`, `onInvalidCapture`, `onLoad`, `onLoadCapture`, `onError`, `onErrorCapture`, `onKeyDownCapture`, `onKeyPress`, `onKeyPressCapture`, `onKeyUpCapture`, `onAbort`, `onAbortCapture`, `onCanPlay`, `onCanPlayCapture`, `onCanPlayThrough`, `onCanPlayThroughCapture`, `onDurationChange`, `onDurationChangeCapture`, `onEmptied`, `onEmptiedCapture`, `onEncrypted`, `onEncryptedCapture`, `onEnded`, `onEndedCapture`, `onLoadedData`, `onLoadedDataCapture`, `onLoadedMetadata`, `onLoadedMetadataCapture`, `onLoadStart`, `onLoadStartCapture`, `onPause`, `onPauseCapture`, `onPlay`, `onPlayCapture`, `onPlaying`, `onPlayingCapture`, `onProgress`, `onProgressCapture`, `onRateChange`, `onRateChangeCapture`, `onSeeked`, `onSeekedCapture`, `onSeeking`, `onSeekingCapture`, `onStalled`, `onStalledCapture`, `onSuspend`, `onSuspendCapture`, `onTimeUpdate`, `onTimeUpdateCapture`, `onVolumeChange`, `onVolumeChangeCapture`, `onWaiting`, `onWaitingCapture`, `onAuxClick`, `onAuxClickCapture`, `onClickCapture`, `onContextMenu`, `onContextMenuCapture`, `onDoubleClick`, `onDoubleClickCapture`, `onDrag`, `onDragCapture`, `onDragEnd`, `onDragEndCapture`, `onDragEnter`, `onDragEnterCapture`, `onDragExit`, `onDragExitCapture`, `onDragLeave`, `onDragLeaveCapture`, `onDragOver`, `onDragOverCapture`, `onDragStart`, `onDragStartCapture`, `onDrop`, `onDropCapture`, `onMouseDown`, `onMouseDownCapture`, `onMouseEnter`, `onMouseLeave`, `onMouseMove`, `onMouseMoveCapture`, `onMouseOut`, `onMouseOutCapture`, `onMouseOver`, `onMouseOverCapture`, `onMouseUp`, `onMouseUpCapture`, `onSelectCapture`, `onTouchCancel`, `onTouchCancelCapture`, `onTouchEnd`, `onTouchEndCapture`, `onTouchMove`, `onTouchMoveCapture`, `onTouchStart`, `onTouchStartCapture`, `onPointerDown`, `onPointerDownCapture`, `onPointerMove`, `onPointerMoveCapture`, `onPointerUp`, `onPointerUpCapture`, `onPointerCancel`, `onPointerCancelCapture`, `onPointerEnter`, `onPointerLeave`, `onPointerOver`, `onPointerOverCapture`, `onPointerOut`, `onPointerOutCapture`, `onGotPointerCapture`, `onGotPointerCaptureCapture`, `onLostPointerCapture`, `onLostPointerCaptureCapture`, `onScroll`, `onScrollCapture`, `onScrollEnd`, `onScrollEndCapture`, `onWheel`, `onWheelCapture`, `onAnimationStart`, `onAnimationStartCapture`, `onAnimationEnd`, `onAnimationEndCapture`, `onAnimationIteration`, `onAnimationIterationCapture`, `onToggle`, `onBeforeToggle`, `onTransitionCancel`, `onTransitionCancelCapture`, `onTransitionEnd`, `onTransitionEndCapture`, `onTransitionRun`, `onTransitionRunCapture`, `onTransitionStart`, `onTransitionStartCapture`, `onFocus`, `onBlur`, `onKeyDown`, `onKeyUp`, `onClick`.
