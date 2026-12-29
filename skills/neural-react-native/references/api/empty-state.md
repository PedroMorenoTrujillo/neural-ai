# @neural-ui/react-native/empty-state

## NeuEmptyState

export declare function NeuEmptyState({ title, description, actionLabel, onAction, children, }: NeuEmptyStateProps): import("react").JSX.Element;

import { NeuEmptyState } from "@neural-ui/react-native/empty-state";

| Name | Type | Required | Default expression |
| --- | --- | --- | --- |
| actionLabel | string | no | — |
| children | ReactNode | no | — |
| description | string | no | '' |
| onAction | () => void | no | — |
| title | string | yes | — |

## NeuEmptyStateProps

export interface NeuEmptyStateProps { title: string; description?: string; actionLabel?: string; onAction?: () => void; children?: ReactNode; }
