# @neural-ui/react-native/meter-group

## NeuMeterGroup

export declare function NeuMeterGroup({ label, items, max, tone, }: NeuMeterGroupProps): import("react").JSX.Element;

import { NeuMeterGroup } from "@neural-ui/react-native/meter-group";

| Name | Type | Required | Default expression |
| --- | --- | --- | --- |
| items | readonly (NeuOption & { readonly value: number; })[] | no | [] |
| label | string | no | 'Distribution' |
| max | number | no | — |
| tone | NeuTone | no | 'brand' |

## NeuMeterGroupProps

export interface NeuMeterGroupProps { label?: string; items?: readonly (NeuOption & { readonly value: number; })[]; max?: number; tone?: NeuTone; }
