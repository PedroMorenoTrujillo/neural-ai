# @neural-ui/react-native/inline-editor

## NeuInlineEditor

export declare function NeuInlineEditor(props: NeuInlineEditorProps): import("react").JSX.Element;

import { NeuInlineEditor } from "@neural-ui/react-native/inline-editor";

| Name | Type | Required | Default expression |
| --- | --- | --- | --- |
| cancelLabel | string | no | — |
| defaultEditing | boolean | no | — |
| defaultValue | string | no | — |
| disabled | boolean | no | — |
| editing | boolean | no | — |
| error | string | no | — |
| hint | string | no | — |
| invalid | boolean | no | — |
| label | string | yes | — |
| onCancelled | () => void | no | — |
| onEditingChange | (v: boolean) => void | no | — |
| onSaved | (v: string) => void | no | — |
| onTouch | () => void | no | — |
| onValueChange | (text: string) => void | no | — |
| placeholder | string | no | — |
| readonly | boolean | no | — |
| required | boolean | no | — |
| requiredLabel | string | no | — |
| saveLabel | string | no | — |
| touched | boolean | no | — |
| value | string | no | — |

## NeuInlineEditorProps

export interface NeuInlineEditorProps extends NeuTextControlProps { editing?: boolean; defaultEditing?: boolean; onEditingChange?: (v: boolean) => void; placeholder?: string; saveLabel?: string; cancelLabel?: string; onSaved?: (v: string) => void; onCancelled?: () => void; }
