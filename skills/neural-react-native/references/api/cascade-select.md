# @neural-ui/react-native/cascade-select

## NeuCascadeSelect

export declare function NeuCascadeSelect(props: NeuCascadeSelectProps): import("react").JSX.Element;

import { NeuCascadeSelect } from "@neural-ui/react-native/cascade-select";

| Name | Type | Required | Default expression |
| --- | --- | --- | --- |
| backLabel | string | no | 'Back' |
| closeLabel | string | no | — |
| defaultValue | string | no | — |
| disabled | boolean | no | — |
| error | string | no | — |
| hint | string | no | — |
| invalid | boolean | no | — |
| label | string | yes | — |
| nodes | readonly NeuTreeNode[] | no | [] |
| onTouch | () => void | no | — |
| onValueChange | (text: string) => void | no | — |
| placeholder | string | no | 'Choose item' |
| readonly | boolean | no | — |
| required | boolean | no | — |
| requiredLabel | string | no | — |
| rootLabel | string | no | 'All categories' |
| touched | boolean | no | — |
| value | string | no | — |

## NeuCascadeSelectProps

export interface NeuCascadeSelectProps extends ChoiceProps { nodes?: readonly NeuTreeNode[]; backLabel?: string; rootLabel?: string; }
