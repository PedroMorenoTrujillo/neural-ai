# @neural-ui/react-native/accordion

## NeuAccordion

export declare function NeuAccordion({ items, expanded, defaultExpanded, onExpandedChange, multiple, disabled, }: NeuAccordionProps): import("react").JSX.Element;

import { NeuAccordion } from "@neural-ui/react-native/accordion";

| Name | Type | Required | Default expression |
| --- | --- | --- | --- |
| defaultExpanded | readonly string[] | no | [] |
| disabled | boolean | no | false |
| expanded | readonly string[] | no | — |
| items | readonly NeuOption[] | no | [] |
| multiple | boolean | no | false |
| onExpandedChange | (ids: readonly string[]) => void | no | — |

## NeuAccordionProps

export interface NeuAccordionProps { items?: readonly NeuOption[]; expanded?: readonly string[]; defaultExpanded?: readonly string[]; onExpandedChange?: (ids: readonly string[]) => void; multiple?: boolean; disabled?: boolean; }
