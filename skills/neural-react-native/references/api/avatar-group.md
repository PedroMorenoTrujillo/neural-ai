# @neural-ui/react-native/avatar-group

## NeuAvatarGroup

export declare function NeuAvatarGroup({ items, max, moreLabel, tone, size, }: NeuAvatarGroupProps): import("react").JSX.Element;

import { NeuAvatarGroup } from "@neural-ui/react-native/avatar-group";

| Name | Type | Required | Default expression |
| --- | --- | --- | --- |
| items | readonly (NeuOption & { readonly uri?: string; readonly tone?: NeuTone; })[] | no | [] |
| max | number | no | 4 |
| moreLabel | string | no | 'more people' |
| size | NeuSize | no | 'md' |
| tone | NeuTone | no | 'brand' |

## NeuAvatarGroupProps

export interface NeuAvatarGroupProps { items?: readonly (NeuOption & { readonly uri?: string; readonly tone?: NeuTone; })[]; max?: number; moreLabel?: string; tone?: NeuTone; size?: NeuSize; }
