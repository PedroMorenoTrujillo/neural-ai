# @neural-ui/react-native/tree-select

## NeuTreeSelect

export declare function NeuTreeSelect(props: NeuTreeSelectProps): import("react").JSX.Element;

import { NeuTreeSelect } from "@neural-ui/react-native/tree-select";

| Name | Type | Required | Default expression |
| --- | --- | --- | --- |
| closeLabel | string | no | — |
| defaultValue | string | no | — |
| disabled | boolean | no | — |
| emptyLabel | string | no | 'No items' |
| error | string | no | — |
| expandLabel | string | no | 'Expand' |
| hint | string | no | — |
| invalid | boolean | no | — |
| label | string | yes | — |
| leafOnly | boolean | no | true |
| nodes | readonly NeuTreeNode[] | no | [] |
| onTouch | () => void | no | — |
| onValueChange | (text: string) => void | no | — |
| placeholder | string | no | 'Choose item' |
| readonly | boolean | no | — |
| required | boolean | no | — |
| requiredLabel | string | no | — |
| touched | boolean | no | — |
| value | string | no | — |

## NeuTreeSelectProps

export interface NeuTreeSelectProps extends ChoiceProps { nodes?: readonly NeuTreeNode[]; leafOnly?: boolean; expandLabel?: string; emptyLabel?: string; }
