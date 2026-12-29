# @neural-ui/react-native/filter-bar

## NeuFilterBar

export declare function NeuFilterBar({ label, options, value, defaultValue, onValueChange, query, defaultQuery, onQueryChange, disabled, searchLabel, clearLabel, }: NeuFilterBarProps): import("react").JSX.Element;

import { NeuFilterBar } from "@neural-ui/react-native/filter-bar";

| Name | Type | Required | Default expression |
| --- | --- | --- | --- |
| clearLabel | string | no | 'Clear filters' |
| defaultQuery | string | no | '' |
| defaultValue | readonly string[] | no | [] |
| disabled | boolean | no | false |
| label | string | no | 'Filters' |
| onQueryChange | (q: string) => void | no | — |
| onValueChange | (v: readonly string[]) => void | no | — |
| options | readonly NeuOption[] | no | [] |
| query | string | no | — |
| searchLabel | string | no | 'Search' |
| value | readonly string[] | no | — |

## NeuFilterBarProps

export interface NeuFilterBarProps { label?: string; options?: readonly NeuOption[]; value?: readonly string[]; defaultValue?: readonly string[]; onValueChange?: (v: readonly string[]) => void; query?: string; defaultQuery?: string; onQueryChange?: (q: string) => void; disabled?: boolean; searchLabel?: string; clearLabel?: string; }
