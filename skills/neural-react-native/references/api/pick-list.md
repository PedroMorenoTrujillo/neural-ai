# @neural-ui/react-native/pick-list

## NeuPickList

export declare function NeuPickList({ label, options, value, defaultValue, onValueChange, disabled, readonly, selectedLabel, availableLabel, upLabel, downLabel, removeLabel, addLabel, emptySelectedLabel, emptyAvailableLabel, onTouch, }: NeuPickListProps): import("react").JSX.Element;

import { NeuPickList } from "@neural-ui/react-native/pick-list";

| Name | Type | Required | Default expression |
| --- | --- | --- | --- |
| addLabel | string | no | 'Add' |
| availableLabel | string | no | 'Available' |
| defaultValue | readonly string[] | no | [] |
| disabled | boolean | no | false |
| downLabel | string | no | 'Move down' |
| emptyAvailableLabel | string | no | 'All items selected' |
| emptySelectedLabel | string | no | 'No items selected' |
| label | string | yes | — |
| onTouch | () => void | no | — |
| onValueChange | (ids: readonly string[]) => void | no | — |
| options | readonly NeuOption[] | no | [] |
| readonly | boolean | no | false |
| removeLabel | string | no | 'Remove' |
| selectedLabel | string | no | 'Selected' |
| upLabel | string | no | 'Move up' |
| value | readonly string[] | no | — |

## NeuPickListProps

export interface NeuPickListProps { label: string; options?: readonly NeuOption[]; value?: readonly string[]; defaultValue?: readonly string[]; onValueChange?: (ids: readonly string[]) => void; disabled?: boolean; readonly?: boolean; selectedLabel?: string; availableLabel?: string; upLabel?: string; downLabel?: string; removeLabel?: string; addLabel?: string; emptySelectedLabel?: string; emptyAvailableLabel?: string; onTouch?: () => void; }
