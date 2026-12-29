# @neural-ui/react-native/listbox

## NeuListbox

export declare function NeuListbox({ label, options, appearance, itemTemplate, children, value, defaultValue, onValueChange, multiple, disabled, readonly, emptyLabel, onSelected, onTouch, }: NeuListboxProps): import("react").JSX.Element;

import { NeuListbox } from "@neural-ui/react-native/listbox";

| Name | Type | Required | Default expression |
| --- | --- | --- | --- |
| appearance | 'cards' \| 'plain' | no | 'cards' |
| children | (context: NeuListboxItemContext) => ReactNode | no | — |
| defaultValue | readonly string[] | no | [] |
| disabled | boolean | no | false |
| emptyLabel | string | no | 'No options' |
| itemTemplate | (context: NeuListboxItemContext) => ReactNode | no | — |
| label | string | yes | — |
| multiple | boolean | no | false |
| onSelected | (id: string) => void | no | — |
| onTouch | () => void | no | — |
| onValueChange | (ids: readonly string[]) => void | no | — |
| options | readonly NeuOption[] | no | [] |
| readonly | boolean | no | false |
| value | readonly string[] | no | — |

## NeuListboxItemContext

export interface NeuListboxItemContext { item: NeuOption; index: number; selected: boolean; disabled: boolean; }

## NeuListboxProps

export interface NeuListboxProps { label: string; options?: readonly NeuOption[]; appearance?: 'cards' | 'plain'; itemTemplate?: (context: NeuListboxItemContext) => ReactNode; children?: (context: NeuListboxItemContext) => ReactNode; value?: readonly string[]; defaultValue?: readonly string[]; onValueChange?: (ids: readonly string[]) => void; multiple?: boolean; disabled?: boolean; readonly?: boolean; emptyLabel?: string; onSelected?: (id: string) => void; onTouch?: () => void; }
