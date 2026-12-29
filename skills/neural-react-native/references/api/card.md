# @neural-ui/react-native/card

## NeuCard

export declare function NeuCard({ title, description, variant, header, children, footer, }: NeuCardProps): import("react").JSX.Element;

import { NeuCard } from "@neural-ui/react-native/card";

| Name | Type | Required | Default expression |
| --- | --- | --- | --- |
| children | ReactNode | no | — |
| description | string | no | — |
| footer | ReactNode | no | — |
| header | ReactNode | no | — |
| title | string | no | — |
| variant | 'surface' \| 'tonal' \| 'outlined' | no | 'surface' |

## NeuCardProps

export interface NeuCardProps { title?: string; description?: string; variant?: 'surface' | 'tonal' | 'outlined'; header?: ReactNode; footer?: ReactNode; children?: ReactNode; }
