# @neural-ui/react-native/tabs

## NeuTabPanel

export declare function NeuTabPanel({ id, children }: NeuTabPanelProps): import("react").JSX.Element;

import { NeuTabPanel } from "@neural-ui/react-native/tabs";

| Name | Type | Required | Default expression |
| --- | --- | --- | --- |
| children | ReactNode | no | — |
| id | string | yes | — |

## NeuTabPanelProps

export interface NeuTabPanelProps { id: string; children?: ReactNode; }

## NeuTabs

export declare function NeuTabs({ label, tabs, value, defaultValue, onValueChange, disabled, children, }: NeuTabsProps): import("react").JSX.Element;

import { NeuTabs } from "@neural-ui/react-native/tabs";

| Name | Type | Required | Default expression |
| --- | --- | --- | --- |
| children | ReactNode | no | — |
| defaultValue | string | no | '' |
| disabled | boolean | no | false |
| label | string | no | 'Tabs' |
| onValueChange | (v: string) => void | no | — |
| tabs | readonly NeuOption[] | no | [] |
| value | string | no | — |

## NeuTabsProps

export interface NeuTabsProps { label?: string; tabs?: readonly NeuOption[]; value?: string; defaultValue?: string; onValueChange?: (v: string) => void; disabled?: boolean; children?: ReactNode; }
