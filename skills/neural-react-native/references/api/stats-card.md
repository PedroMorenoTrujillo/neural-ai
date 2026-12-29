# @neural-ui/react-native/stats-card

## NeuStatsCard

export declare function NeuStatsCard({ label, value, change, description, svg, tone, children, }: NeuStatsCardProps): import("react").JSX.Element;

import { NeuStatsCard } from "@neural-ui/react-native/stats-card";

| Name | Type | Required | Default expression |
| --- | --- | --- | --- |
| change | string | no | — |
| children | ReactNode | no | — |
| description | string | no | — |
| label | string | yes | — |
| svg | string | no | — |
| tone | NeuTone | no | 'brand' |
| value | string \| number | yes | — |

## NeuStatsCardProps

export interface NeuStatsCardProps { label: string; value: string | number; change?: string; description?: string; svg?: string; tone?: NeuTone; children?: ReactNode; }
