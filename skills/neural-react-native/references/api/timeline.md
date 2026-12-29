# @neural-ui/react-native/timeline

## NeuTimeline

export declare function NeuTimeline({ label, completedLabel, pendingLabel, items, }: NeuTimelineProps): import("react").JSX.Element;

import { NeuTimeline } from "@neural-ui/react-native/timeline";

| Name | Type | Required | Default expression |
| --- | --- | --- | --- |
| completedLabel | string | no | 'Completed' |
| items | readonly (NeuOption & { readonly date?: string; readonly done?: boolean; })[] | no | [] |
| label | string | no | 'Timeline' |
| pendingLabel | string | no | 'Pending' |

## NeuTimelineProps

export interface NeuTimelineProps { label?: string; completedLabel?: string; pendingLabel?: string; items?: readonly (NeuOption & { readonly date?: string; readonly done?: boolean; })[]; }
