# @neural-ui/react-native/input-tags

## NeuInputTags

export declare function NeuInputTags({ label, value, defaultValue, onValueChange, disabled, readonly, max, addLabel, placeholder, removeLabel, duplicateLabel, onTouch, }: NeuInputTagsProps): import("react").JSX.Element;

import { NeuInputTags } from "@neural-ui/react-native/input-tags";

| Name | Type | Required | Default expression |
| --- | --- | --- | --- |
| addLabel | string | no | 'Add' |
| defaultValue | readonly string[] | no | [] |
| disabled | boolean | no | false |
| duplicateLabel | string | no | 'Duplicate' |
| label | string | yes | — |
| max | number | no | 20 |
| onTouch | () => void | no | — |
| onValueChange | (tags: readonly string[]) => void | no | — |
| placeholder | string | no | '' |
| readonly | boolean | no | false |
| removeLabel | string | no | 'Remove' |
| value | readonly string[] | no | — |

## NeuInputTagsProps

export interface NeuInputTagsProps { label: string; value?: readonly string[]; defaultValue?: readonly string[]; onValueChange?: (tags: readonly string[]) => void; disabled?: boolean; readonly?: boolean; max?: number; addLabel?: string; placeholder?: string; removeLabel?: string; duplicateLabel?: string; onTouch?: () => void; }
