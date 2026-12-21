# Autocomplete · React 1.0.3

`import { Autocomplete } from "@neural-ui/react/autocomplete";`

## Autocomplete

- `value` — `string | undefined`
- `defaultValue` — `string | undefined`
- `onValueChange` — `((value: string) => void) | undefined`
- `suggestions` (required) — `readonly string[]`
- `groupBy` — `((item: string) => string) | undefined`
- `loading` — `boolean | undefined`
- `loadingLabel` — `string | undefined`
- `label` (required) — `string`
- `emptyLabel` — `string | undefined`
- `clearable` — `boolean | undefined`
- `clearLabel` — `string | undefined`
- `staticLabel` — `boolean | undefined`
- `dropdown` — `boolean | undefined`
- `virtualScroll` — `boolean | undefined`
- `slots` — `{ clearIcon?: React.ReactNode; dropdownIcon?: React.ReactNode; loadingIcon?: React.ReactNode; group?: (name: string) => React.ReactNode; option?: (item: string) => React.ReactNode; loader?: React.ReactNode; empty?: React.ReactNode; } | undefined`
- `header` — `import("react").ReactNode`
- `footer` — `import("react").ReactNode`
- `dropdownLabel` — `string | undefined`
- `hint` — `string | undefined`
- `error` — `string | undefined`
- `size` — `"sm" | "md" | "lg" | undefined`
- `variant` — `"outline" | "solid" | undefined`
- `fluid` — `boolean | undefined`
- `type` — `"search" | "text" | "email" | "tel" | "url" | undefined`
- `inputSize` — `number | undefined`
- `delay` — `number | undefined`
- `minQueryLength` — `number | undefined`
- `autoHighlight` — `boolean | undefined`
- `autoOptionFocus` — `boolean | undefined`
- `completeOnFocus` — `boolean | undefined`
- `dropdownMode` — `"blank" | "current" | undefined`
- `focusOnHover` — `boolean | undefined`
- `selectOnFocus` — `boolean | undefined`
- `showEmptyMessage` — `boolean | undefined`
- `allowFreeText` — `boolean | undefined`
- `searchMessage` — `string | undefined`
- `selectionMessage` — `string | undefined`
- `emptySelectionMessage` — `string | undefined`
- `listLabel` — `string | undefined`
- `dataFirst` — `number | undefined`
- `totalItems` — `number | undefined`
- `virtualScrollItemSize` — `number | undefined`
- `virtualScrollVisibleItems` — `number | undefined`
- `virtualScrollBuffer` — `number | undefined`
- `scrollHeight` — `string | undefined`
- `onLoadMore` — `(() => void) | undefined`
- `onSelect` — `((suggestion: string) => void) | undefined`

Inherited React attributes: `form`, `slot`, `style`, `title`, `pattern`, `ref`, `key`, `accept`, `alt`, `autoComplete`, `capture`, `checked`, `disabled`, `formAction`, `formEncType`, `formMethod`, `formNoValidate`, `formTarget`, `height`, `max`, `maxLength`, `min`, `minLength`, `multiple`, `name`, `placeholder`, `readOnly`, `required`, `src`, `step`, `webkitdirectory`, `width`, `onChange`, `defaultChecked`, `suppressContentEditableWarning`, `suppressHydrationWarning`, `accessKey`, `autoCapitalize`, `autoFocus`, `className`, `contentEditable`, `contextMenu`, `dir`, `draggable`, `enterKeyHint`, `hidden`, `id`, `lang`, `nonce`, `spellCheck`, `tabIndex`, `translate`, `radioGroup`, `role`, `about`, `content`, `datatype`, `inlist`, `prefix`, `property`, `rel`, `resource`, `rev`, `typeof`, `vocab`, `autoCorrect`, `autoSave`, `color`, `itemProp`, `itemScope`, `itemType`, `itemID`, `itemRef`, `results`, `security`, `unselectable`, `popover`, `popoverTargetAction`, `popoverTarget`, `inert`, `inputMode`, `is`, `exportparts`, `part`, `aria-activedescendant`, `aria-atomic`, `aria-autocomplete`, `aria-braillelabel`, `aria-brailleroledescription`, `aria-busy`, `aria-checked`, `aria-colcount`, `aria-colindex`, `aria-colindextext`, `aria-colspan`, `aria-controls`, `aria-current`, `aria-describedby`, `aria-description`, `aria-details`, `aria-disabled`, `aria-dropeffect`, `aria-errormessage`, `aria-expanded`, `aria-flowto`, `aria-grabbed`, `aria-haspopup`, `aria-hidden`, `aria-invalid`, `aria-keyshortcuts`, `aria-label`, `aria-labelledby`, `aria-level`, `aria-live`, `aria-modal`, `aria-multiline`, `aria-multiselectable`, `aria-orientation`, `aria-owns`, `aria-placeholder`, `aria-posinset`, `aria-pressed`, `aria-readonly`, `aria-relevant`, `aria-required`, `aria-roledescription`, `aria-rowcount`, `aria-rowindex`, `aria-rowindextext`, `aria-rowspan`, `aria-selected`, `aria-setsize`, `aria-sort`, `aria-valuemax`, `aria-valuemin`, `aria-valuenow`, `aria-valuetext`, `dangerouslySetInnerHTML`, `onCopy`, `onCopyCapture`, `onCut`, `onCutCapture`, `onPaste`, `onPasteCapture`, `onCompositionEnd`, `onCompositionEndCapture`, `onCompositionStart`, `onCompositionStartCapture`, `onCompositionUpdate`, `onCompositionUpdateCapture`, `onFocus`, `onFocusCapture`, `onBlur`, `onBlurCapture`, `onChangeCapture`, `onBeforeInput`, `onBeforeInputCapture`, `onInput`, `onInputCapture`, `onReset`, `onResetCapture`, `onSubmit`, `onSubmitCapture`, `onInvalid`, `onInvalidCapture`, `onLoad`, `onLoadCapture`, `onError`, `onErrorCapture`, `onKeyDown`, `onKeyDownCapture`, `onKeyPress`, `onKeyPressCapture`, `onKeyUp`, `onKeyUpCapture`, `onAbort`, `onAbortCapture`, `onCanPlay`, `onCanPlayCapture`, `onCanPlayThrough`, `onCanPlayThroughCapture`, `onDurationChange`, `onDurationChangeCapture`, `onEmptied`, `onEmptiedCapture`, `onEncrypted`, `onEncryptedCapture`, `onEnded`, `onEndedCapture`, `onLoadedData`, `onLoadedDataCapture`, `onLoadedMetadata`, `onLoadedMetadataCapture`, `onLoadStart`, `onLoadStartCapture`, `onPause`, `onPauseCapture`, `onPlay`, `onPlayCapture`, `onPlaying`, `onPlayingCapture`, `onProgress`, `onProgressCapture`, `onRateChange`, `onRateChangeCapture`, `onSeeked`, `onSeekedCapture`, `onSeeking`, `onSeekingCapture`, `onStalled`, `onStalledCapture`, `onSuspend`, `onSuspendCapture`, `onTimeUpdate`, `onTimeUpdateCapture`, `onVolumeChange`, `onVolumeChangeCapture`, `onWaiting`, `onWaitingCapture`, `onAuxClick`, `onAuxClickCapture`, `onClick`, `onClickCapture`, `onContextMenu`, `onContextMenuCapture`, `onDoubleClick`, `onDoubleClickCapture`, `onDrag`, `onDragCapture`, `onDragEnd`, `onDragEndCapture`, `onDragEnter`, `onDragEnterCapture`, `onDragExit`, `onDragExitCapture`, `onDragLeave`, `onDragLeaveCapture`, `onDragOver`, `onDragOverCapture`, `onDragStart`, `onDragStartCapture`, `onDrop`, `onDropCapture`, `onMouseDown`, `onMouseDownCapture`, `onMouseEnter`, `onMouseLeave`, `onMouseMove`, `onMouseMoveCapture`, `onMouseOut`, `onMouseOutCapture`, `onMouseOver`, `onMouseOverCapture`, `onMouseUp`, `onMouseUpCapture`, `onSelectCapture`, `onTouchCancel`, `onTouchCancelCapture`, `onTouchEnd`, `onTouchEndCapture`, `onTouchMove`, `onTouchMoveCapture`, `onTouchStart`, `onTouchStartCapture`, `onPointerDown`, `onPointerDownCapture`, `onPointerMove`, `onPointerMoveCapture`, `onPointerUp`, `onPointerUpCapture`, `onPointerCancel`, `onPointerCancelCapture`, `onPointerEnter`, `onPointerLeave`, `onPointerOver`, `onPointerOverCapture`, `onPointerOut`, `onPointerOutCapture`, `onGotPointerCapture`, `onGotPointerCaptureCapture`, `onLostPointerCapture`, `onLostPointerCaptureCapture`, `onScroll`, `onScrollCapture`, `onScrollEnd`, `onScrollEndCapture`, `onWheel`, `onWheelCapture`, `onAnimationStart`, `onAnimationStartCapture`, `onAnimationEnd`, `onAnimationEndCapture`, `onAnimationIteration`, `onAnimationIterationCapture`, `onToggle`, `onBeforeToggle`, `onTransitionCancel`, `onTransitionCancelCapture`, `onTransitionEnd`, `onTransitionEndCapture`, `onTransitionRun`, `onTransitionRunCapture`, `onTransitionStart`, `onTransitionStartCapture`.
