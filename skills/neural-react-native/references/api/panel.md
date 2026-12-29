# @neural-ui/react-native/panel

## NeuPanel

export declare function NeuPanel({ title, collapsed, defaultCollapsed, onCollapsedChange, collapsible, header, footer, children, }: NeuPanelProps): import("react").JSX.Element;

import { NeuPanel } from "@neural-ui/react-native/panel";

| Name | Type | Required | Default expression |
| --- | --- | --- | --- |
| children | ReactNode | no | — |
| collapsed | boolean | no | — |
| collapsible | boolean | no | true |
| defaultCollapsed | boolean | no | false |
| footer | ReactNode | no | — |
| header | ReactNode | no | — |
| onCollapsedChange | (value: boolean) => void | no | — |
| title | string | yes | — |

## NeuPanelProps

export interface NeuPanelProps { title: string; collapsed?: boolean; defaultCollapsed?: boolean; onCollapsedChange?: (value: boolean) => void; collapsible?: boolean; header?: ReactNode; footer?: ReactNode; children?: ReactNode; }
