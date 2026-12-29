# @neural-ui/react-native/nav

## NeuNav

export declare function NeuNav({ label, items, disabled, value, defaultValue, onValueChange, onNavigate, }: NeuNavProps): import("react").JSX.Element;

import { NeuNav } from "@neural-ui/react-native/nav";

| Name | Type | Required | Default expression |
| --- | --- | --- | --- |
| defaultValue | string | no | '' |
| disabled | boolean | no | false |
| items | readonly NeuNavItem[] | no | [] |
| label | string | no | 'Navigation' |
| onNavigate | (id: string) => void | no | — |
| onValueChange | (value: string) => void | no | — |
| value | string | no | — |

## NeuNavItem

export interface NeuNavItem extends NeuOption { readonly svg?: string; }

## NeuNavProps

export interface NeuNavProps { label?: string; items?: readonly NeuNavItem[]; disabled?: boolean; value?: string; defaultValue?: string; onValueChange?: (value: string) => void; onNavigate?: (id: string) => void; }
