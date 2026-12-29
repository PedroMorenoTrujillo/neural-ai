# @neural-ui/react-native/select

## NeuSelect

export declare function NeuSelect(props: NeuSelectProps): import("react").JSX.Element;

import { NeuSelect } from "@neural-ui/react-native/select";

| Name | Type | Required | Default expression |
| --- | --- | --- | --- |
| children | (ctx: NeuSelectItemContext) => ReactNode | no | — |
| closeLabel | string | no | — |
| defaultValue | string | no | — |
| defaultValues | readonly string[] | no | [] |
| disabled | boolean | no | — |
| emptyLabel | string | no | 'No matching options' |
| error | string | no | — |
| hint | string | no | — |
| invalid | boolean | no | — |
| itemTemplate | (ctx: NeuSelectItemContext) => ReactNode | no | — |
| label | string | yes | — |
| multiple | boolean | no | false |
| onTouch | () => void | no | — |
| onValueChange | (text: string) => void | no | — |
| onValuesChange | (values: readonly string[]) => void | no | — |
| options | readonly NeuOption[] | no | [] |
| placeholder | string | no | 'Choose' |
| readonly | boolean | no | — |
| required | boolean | no | — |
| requiredLabel | string | no | — |
| searchLabel | string | no | 'Search options' |
| searchPlaceholder | string | no | 'Type to filter' |
| searchable | boolean | no | false |
| selectedTemplate | (ctx: NeuSelectSelectedContext) => ReactNode | no | — |
| touched | boolean | no | — |
| value | string | no | — |
| values | readonly string[] | no | — |

## NeuSelectItemContext

export type NeuSelectItemContext = NeuListboxItemContext;

## NeuSelectProps

export interface NeuSelectProps extends ChoiceProps { options?: readonly NeuOption[]; multiple?: boolean; values?: readonly string[]; defaultValues?: readonly string[]; onValuesChange?: (values: readonly string[]) => void; searchable?: boolean; searchLabel?: string; searchPlaceholder?: string; emptyLabel?: string; itemTemplate?: (ctx: NeuSelectItemContext) => ReactNode; selectedTemplate?: (ctx: NeuSelectSelectedContext) => ReactNode; children?: (ctx: NeuSelectItemContext) => ReactNode; }

## NeuSelectSelectedContext

export interface NeuSelectSelectedContext { options: readonly NeuOption[]; value: string; values: readonly string[]; placeholder: string; }
